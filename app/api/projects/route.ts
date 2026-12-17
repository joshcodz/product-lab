import { NextRequest, NextResponse } from "next/server";
import { getAllProjects, createProject } from "@/lib/db";
import { isAuthenticated } from "@/lib/auth";
import { validateProjectCover } from "@/lib/projectCover";

// GET /api/projects — list all projects
export async function GET() {
  try {
    const projects = await getAllProjects();
    return NextResponse.json(projects);
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to fetch projects" }, { status: 500 });
  }
}

// POST /api/projects — create a new project
export async function POST(req: NextRequest) {
  if (!isAuthenticated()) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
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

    const project = await createProject({
      title: formData ? String(formData.get("title") ?? "") : body.title ?? "",
      label: formData ? String(formData.get("label") ?? "") : body.label ?? "",
      headline: formData ? String(formData.get("headline") ?? "") : body.headline ?? "",
      description: formData ? String(formData.get("description") ?? "") : body.description ?? "",
      slug: formData ? String(formData.get("slug") ?? "") : body.slug ?? "",
      external_link: formData
        ? String(formData.get("external_link") ?? "") || null
        : body.external_link ?? null,
      is_featured: formData ? formData.get("is_featured") === "true" : body.is_featured ?? false,
      sort_order: formData ? Number(formData.get("sort_order") ?? 0) : body.sort_order ?? 0,
      cover_mime: cover?.cover_mime ?? null,
      cover_data: cover?.cover_data ?? null,
    });
    return NextResponse.json(project, { status: 201 });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Failed to create project" }, { status: 500 });
  }
}
