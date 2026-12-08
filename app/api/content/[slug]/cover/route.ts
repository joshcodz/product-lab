import { NextRequest, NextResponse } from "next/server";
import { getContentItemBySlug, getContentMedia } from "@/lib/db";

export const runtime = "nodejs";
export const revalidate = 0;

export async function GET(
  _request: NextRequest,
  { params }: { params: { slug: string } }
) {
  try {
    const [item, coverData] = await Promise.all([
      getContentItemBySlug(params.slug),
      getContentMedia(params.slug, "cover_data"),
    ]);
    if (!item || !coverData) {
      return NextResponse.json({ error: "Cover not found" }, { status: 404 });
    }

    return new NextResponse(Buffer.from(coverData, "base64"), {
      headers: {
        "Content-Type": item.cover_mime,
        "X-Content-Type-Options": "nosniff",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch (error) {
    console.error("Failed to load content cover", error);
    return NextResponse.json({ error: "Failed to load cover" }, { status: 500 });
  }
}
