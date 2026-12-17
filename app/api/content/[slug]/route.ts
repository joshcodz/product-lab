import { NextRequest, NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { CONTENT_KINDS, type ContentKind } from "@/lib/content";
import {
  deleteContentItem,
  getContentItemBySlug,
  getProjectBySlug,
  updateContentItem,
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

function isUploadedFile(value: FormDataEntryValue | null): value is File {
  return value !== null && typeof value !== "string";
}

function isPdf(bytes: Uint8Array): boolean {
  return new TextDecoder().decode(bytes.slice(0, 5)) === "%PDF-";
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

export async function GET(
  _request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const item = await getContentItemBySlug(params.slug);
    return item
      ? NextResponse.json(item)
      : NextResponse.json({ error: "Content not found" }, { status: 404 });
  } catch (error) {
    console.error("Failed to fetch content item", error);
    return NextResponse.json({ error: "Failed to fetch content" }, { status: 500 });
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: { slug: string } }
) {
  if (!isAuthenticated()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const item = await getContentItemBySlug(params.slug);
    if (!item) {
      return NextResponse.json({ error: "Content not found" }, { status: 404 });
    }
    await deleteContentItem(params.slug);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Failed to delete content item", error);
    return NextResponse.json({ error: "Failed to delete content" }, { status: 500 });
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  if (!isAuthenticated()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const currentItem = await getContentItemBySlug(params.slug);
    if (!currentItem) {
      return NextResponse.json({ error: "Content not found" }, { status: 404 });
    }

    const form = await request.formData();
    const title = String(form.get("title") ?? "").trim();
    const author = String(form.get("author") ?? "").trim();
    const kind = String(form.get("kind") ?? "");
    const pdf = form.get("pdf");
    const cover = form.get("cover");
    const pdfFile = isUploadedFile(pdf) ? pdf : null;
    const coverFile = isUploadedFile(cover) ? cover : null;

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
    if (pdf !== null && (!pdfFile || pdfFile.size === 0 || pdfFile.size > MAX_PDF_SIZE)) {
      return NextResponse.json({ error: "Choose a PDF up to 3 MB." }, { status: 400 });
    }
    if (cover !== null && (!coverFile || coverFile.size === 0 || coverFile.size > MAX_COVER_SIZE)) {
      return NextResponse.json({ error: "Choose a cover image up to 3 MB." }, { status: 400 });
    }
    if (coverFile && !IMAGE_TYPES.includes(coverFile.type)) {
      return NextResponse.json(
        { error: "Cover image must be a JPEG, PNG, or WebP." },
        { status: 400 }
      );
    }

    const pdfBytes = pdfFile ? new Uint8Array(await pdfFile.arrayBuffer()) : null;
    const coverBytes = coverFile ? new Uint8Array(await coverFile.arrayBuffer()) : null;
    if (pdfBytes && !isPdf(pdfBytes)) {
      return NextResponse.json({ error: "The selected file is not a valid PDF." }, { status: 400 });
    }
    if (coverBytes && coverFile && !isValidImage(coverBytes, coverFile.type)) {
      return NextResponse.json({ error: "The cover image file is invalid." }, { status: 400 });
    }

    const slug = slugify(title);
    if (!slug) {
      return NextResponse.json({ error: "Title must include letters or numbers." }, { status: 400 });
    }
    const [existingItem, existingProject] = await Promise.all([
      slug === currentItem.slug ? Promise.resolve(null) : getContentItemBySlug(slug),
      getProjectBySlug(slug),
    ]);
    if (existingItem || existingProject) {
      return NextResponse.json(
        { error: "An item with this title already exists. Choose a different title." },
        { status: 409 }
      );
    }

    const item = await updateContentItem(params.slug, {
      title,
      author,
      slug,
      kind: kind as ContentKind,
      ...(pdfBytes && pdfFile
        ? {
            pdf_filename: pdfFile.name.replace(/[\\/\0]/g, "").slice(0, 255) || `${slug}.pdf`,
            pdf_size: pdfFile.size,
            pdf_data: Buffer.from(pdfBytes).toString("base64"),
          }
        : {}),
      ...(coverBytes && coverFile
        ? {
            cover_mime: coverFile.type,
            cover_data: Buffer.from(coverBytes).toString("base64"),
          }
        : {}),
    });

    return NextResponse.json(item);
  } catch (error) {
    console.error("Failed to update content item", error);
    return NextResponse.json({ error: "Failed to update content" }, { status: 500 });
  }
}
