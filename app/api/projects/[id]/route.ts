import { NextRequest, NextResponse } from "next/server";
import { updateProject, deleteProject } from "@/lib/db";
import { isAuthenticated } from "@/lib/auth";
import { validateProjectCover } from "@/lib/projectCover";

// PUT /api/projects/[id] — update a project
export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  if (!isAuthenticated()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const id = Number.parseInt(params.id, 10);
  if (!/^\d+$/.test(params.id) || !Number.isInteger(id) || id < 1) {
    return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  }

  try {
    const formData = req.headers.get("content-type")?.includes("multipart/form-data")
      ? await req.formData()
      : null;
    const body = formData ? null : await req.json();
    const { cover, error } = formData
      ? await validateProjectCover(formData.get("cover"))
      : { cover: null, error: undefined };
    if (error) {
      return NextResponse.json({ error }, { status: 400 });
    }

    const project = await updateProject(id, {
      title: formData ? String(formData.get("title") ?? "") : body.title,
      label: formData ? String(formData.get("label") ?? "") : body.label,
      headline: formData ? String(formData.get("headline") ?? "") : body.headline,
      description: formData ? String(formData.get("description") ?? "") : body.description,
      slug: formData ? String(formData.get("slug") ?? "") : body.slug,
      external_link: formData
        ? String(formData.get("external_link") ?? "") || null
        : body.external_link ?? null,
      is_featured: formData ? formData.get("is_featured") === "true" : body.is_featured,
      sort_order: formData ? Number(formData.get("sort_order") ?? 0) : body.sort_order,
      ...(cover ?? {}),
    });
    return NextResponse.json(project);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to update project" }, { status: 500 });
  }
}

// DELETE /api/projects/[id] — delete a project
export async function DELETE(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  if (!isAuthenticated()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const id = parseInt(params.id, 10);
  if (isNaN(id)) {
    return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  }

  try {
    await deleteProject(id);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to delete project" }, { status: 500 });
  }
}
