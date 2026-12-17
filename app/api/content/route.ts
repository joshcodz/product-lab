import { NextRequest, NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { CONTENT_KINDS, type ContentKind } from "@/lib/content";
import {
  createContentItem,
  getAllContentItems,
  getContentItemBySlug,
  getProjectBySlug,
} from "@/lib/db";

export const runtime = "nodejs";
export const revalidate = 0;

const MAX_PDF_SIZE = 3 * 1024 * 1024;
const MAX_COVER_SIZE = 3 * 1024 * 1024;
const IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];

function slugify(value: string): string {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function isPdf(bytes: Uint8Array): boolean {
  return new TextDecoder().decode(bytes.slice(0, 5)) === "%PDF-";
}

function isUploadedFile(value: FormDataEntryValue | null): value is File {
  return value !== null && typeof value !== "string";
}

function isValidImage(bytes: Uint8Array, mime: string): boolean {
  if (mime === "image/png") {
    return bytes.length >= 8 && bytes.slice(0, 8).join(",") === "137,80,78,71,13,10,26,10";
  }
  if (mime === "image/jpeg") {
    return bytes.length >= 3 && bytes[0] === 255 && bytes[1] === 216 && bytes[2] === 255;
  }
  return (
    mime === "image/webp" &&
    bytes.length >= 12 &&
    new TextDecoder().decode(bytes.slice(0, 4)) === "RIFF" &&
    new TextDecoder().decode(bytes.slice(8, 12)) === "WEBP"
  );
}

export async function GET() {
  try {
    return NextResponse.json(await getAllContentItems());
  } catch (error) {
    console.error("Failed to fetch published content", error);
    return NextResponse.json({ error: "Failed to fetch content" }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  if (!isAuthenticated()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const form = await request.formData();
    const pdf = form.get("pdf");
    const cover = form.get("cover");
    const title = String(form.get("title") ?? "").trim();
    const author = String(form.get("author") ?? "").trim();
    const kind = String(form.get("kind") ?? "");

    if (!title || !author || !CONTENT_KINDS.includes(kind as ContentKind)) {
      return NextResponse.json(
        { error: "Title, author, and a valid content type are required." },
        { status: 400 }
      );
    }
    if (title.length > 200 || author.length > 120) {
      return NextResponse.json(
        { error: "Title must be 200 characters or fewer and author 120 or fewer." },
        { status: 400 }
      );
    }
    if (!isUploadedFile(pdf) || pdf.size === 0 || pdf.size > MAX_PDF_SIZE) {
      return NextResponse.json(
        { error: "Choose a PDF up to 3 MB." },
        { status: 400 }
      );
    }
    if (!isUploadedFile(cover) || cover.size === 0 || cover.size > MAX_COVER_SIZE) {
      return NextResponse.json(
        { error: "Choose a cover image up to 3 MB." },
        { status: 400 }
      );
    }
    if (!IMAGE_TYPES.includes(cover.type)) {
      return NextResponse.json(
        { error: "Cover image must be a JPEG, PNG, or WebP." },
        { status: 400 }
      );
    }

    const pdfBytes = new Uint8Array(await pdf.arrayBuffer());
    const coverBytes = new Uint8Array(await cover.arrayBuffer());
    if (!isPdf(pdfBytes)) {
      return NextResponse.json({ error: "The selected file is not a valid PDF." }, { status: 400 });
    }
    if (!isValidImage(coverBytes, cover.type)) {
      return NextResponse.json({ error: "The cover image file is invalid." }, { status: 400 });
    }

    const slug = slugify(title);
    if (!slug) {
      return NextResponse.json({ error: "Title must include letters or numbers." }, { status: 400 });
    }
    if ((await getContentItemBySlug(slug)) || (await getProjectBySlug(slug))) {
      return NextResponse.json(
        { error: "An item with this title already exists. Choose a different title." },
        { status: 409 }
      );
    }

    const item = await createContentItem({
      title,
      author,
      slug,
      kind: kind as ContentKind,
      pdf_filename: pdf.name.replace(/[\\/\0]/g, "").slice(0, 255) || `${slug}.pdf`,
      pdf_size: pdf.size,
      pdf_data: Buffer.from(pdfBytes).toString("base64"),
      cover_mime: cover.type,
      cover_data: Buffer.from(coverBytes).toString("base64"),
    });

    return NextResponse.json(item, { status: 201 });
  } catch (error) {
    console.error("Failed to publish PDF content", error);
    return NextResponse.json({ error: "Failed to publish content" }, { status: 500 });
  }
}
