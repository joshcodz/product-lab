import { NextRequest, NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { deleteContentItem, getContentItemBySlug } from "@/lib/db";

export const revalidate = 0;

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
