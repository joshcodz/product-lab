import { NextResponse } from "next/server";
import { isAuthenticated } from "@/lib/auth";
import { getNotesForAdmin } from "@/lib/guestbook";

export async function GET() {
  if (!isAuthenticated()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const notes = await getNotesForAdmin();
    return NextResponse.json(
      { notes },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    console.error("[GET /api/admin/guestbook] Error:", error);
    return NextResponse.json(
      { error: "Failed to load guestbook notes" },
      { status: 500 }
    );
  }
}
