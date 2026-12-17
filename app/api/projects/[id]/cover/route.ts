import { NextResponse } from "next/server";
import { getProjectCover } from "@/lib/db";

export const runtime = "nodejs";
export const revalidate = 0;

export async function GET(
  _request: Request,
  { params }: { params: { id: string } }
) {
  const id = Number.parseInt(params.id, 10);
  if (!/^\d+$/.test(params.id) || !Number.isInteger(id) || id < 1) {
    return NextResponse.json({ error: "Invalid project id" }, { status: 400 });
  }

  try {
    const cover = await getProjectCover(id);
    if (!cover) {
      return NextResponse.json({ error: "Cover not found" }, { status: 404 });
    }

    return new NextResponse(Buffer.from(cover.cover_data, "base64"), {
      headers: {
        "Content-Type": cover.cover_mime,
        "X-Content-Type-Options": "nosniff",
        "Cache-Control": "public, max-age=31536000, immutable",
      },
    });
  } catch (error) {
    console.error("Failed to load project cover", error);
    return NextResponse.json({ error: "Failed to load cover" }, { status: 500 });
  }
}
