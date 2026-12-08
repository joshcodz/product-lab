import { NextRequest, NextResponse } from "next/server";
import { getContentItemBySlug, getContentMedia } from "@/lib/db";

export const runtime = "nodejs";
export const revalidate = 0;

export async function GET(
  request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const [item, pdfData] = await Promise.all([
      getContentItemBySlug(params.slug),
      getContentMedia(params.slug, "pdf_data"),
    ]);
    if (!item || !pdfData) {
      return NextResponse.json({ error: "PDF not found" }, { status: 404 });
    }

    return new NextResponse(Buffer.from(pdfData, "base64"), {
      headers: {
        "Content-Type": "application/pdf",
        "Content-Disposition": `${request.nextUrl.searchParams.get("download") === "1" ? "attachment" : "inline"}; filename="${item.pdf_filename.replace(/[^\x20-\x7E"\\]/g, "_").replace(/["\\]/g, "_")}"`,
        "X-Content-Type-Options": "nosniff",
        "Cache-Control": "no-cache, must-revalidate",
      },
    });
  } catch (error) {
    console.error("Failed to load PDF", error);
    return NextResponse.json({ error: "Failed to load PDF" }, { status: 500 });
  }
}
