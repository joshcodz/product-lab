import { NextRequest, NextResponse } from "next/server";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { getConfigValue, upsertConfig } from "@/lib/db";
import { isAuthenticated } from "@/lib/auth";

export const runtime = "nodejs";
export const revalidate = 0;

const MAX_RESUME_SIZE = 5 * 1024 * 1024;

function isUploadedFile(value: FormDataEntryValue | null): value is File {
  return typeof value === "object" && value !== null && "arrayBuffer" in value;
}

function isPdf(bytes: Uint8Array) {
  return new TextDecoder().decode(bytes.slice(0, 5)) === "%PDF-";
}

export async function GET(request: NextRequest) {
  try {
    if (request.nextUrl.searchParams.get("metadata") === "1") {
      const [filename, data] = await Promise.all([
        getConfigValue("resume_pdf_filename"),
        getConfigValue("resume_pdf_data"),
      ]);
      return NextResponse.json({
        filename: filename || null,
        uploaded: Boolean(data),
      });
    }

    let filename = (await getConfigValue("resume_pdf_filename")) || "Josh_Resume.pdf";
    const storedData = await getConfigValue("resume_pdf_data");
    let bytes: Buffer;

    if (storedData) {
      bytes = Buffer.from(storedData, "base64");
    } else {
      bytes = await readFile(path.join(process.cwd(), "public", "resume.pdf"));
    }

    const responseBody = bytes.buffer.slice(
      bytes.byteOffset,
      bytes.byteOffset + bytes.byteLength
    ) as ArrayBuffer;

    return new NextResponse(responseBody, {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `inline; filename="${filename.replace(/[^\x20-\x7E"\\]/g, "_").replace(/["\\]/g, "_")}"`,
        "Cache-Control": "no-cache, must-revalidate",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    console.error("Failed to load resume", error);
    return NextResponse.json({ error: "Resume not found" }, { status: 404 });
  }
}

export async function POST(request: NextRequest) {
  if (!isAuthenticated()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const form = await request.formData();
    const resume = form.get("resume");
    if (!isUploadedFile(resume) || resume.size === 0 || resume.size > MAX_RESUME_SIZE) {
      return NextResponse.json({ error: "Choose a PDF up to 5 MB." }, { status: 400 });
    }

    if (resume.type !== "application/pdf" && !resume.name.toLowerCase().endsWith(".pdf")) {
      return NextResponse.json({ error: "Choose a PDF file." }, { status: 400 });
    }

    const bytes = new Uint8Array(await resume.arrayBuffer());
    if (!isPdf(bytes)) {
      return NextResponse.json({ error: "The selected file is not a valid PDF." }, { status: 400 });
    }

    const filename = resume.name.replace(/[\\/\0]/g, "").slice(0, 255) || "Josh_Resume.pdf";
    await upsertConfig("resume_pdf_filename", filename);
    await upsertConfig("resume_pdf_data", Buffer.from(bytes).toString("base64"));

    return NextResponse.json({ ok: true, filename });
  } catch (error) {
    console.error("Failed to update resume", error);
    return NextResponse.json({ error: "Failed to update resume" }, { status: 500 });
  }
}
