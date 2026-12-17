import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import ProjectsGrid, { WorkCardData } from "@/components/work/ProjectsGrid";
import { getAllContentItems, getAllProjects } from "@/lib/db";

export const revalidate = 0;

export default async function WorkArchivePage() {
  const items: WorkCardData[] = [];

  const [projectResult, contentResult] = await Promise.allSettled([
    getAllProjects(),
    getAllContentItems(),
  ]);

  if (contentResult.status === "fulfilled") {
    for (const item of contentResult.value) {
      items.push({
        id: `content-${item.id}`,
        title: item.title,
        description: `${item.kind} by ${item.author}`,
        kind: item.kind,
        href: `/work/${item.slug}`,
        coverUrl: `/api/content/${item.slug}/cover?v=${item.cover_version}`,
      });
    }
  } else {
    console.error("Could not load published content", contentResult.reason);
  }

  if (projectResult.status === "fulfilled") {
    for (const project of projectResult.value) {
      items.push({
        id: `project-${project.id}`,
        title: project.title,
        description: project.headline || project.description,
        kind: "Project",
        href: `/work/${project.slug}`,
        ...(project.cover_version
          ? {
              coverUrl: `/api/projects/${project.id}/cover?v=${project.cover_version}`,
            }
          : {}),
      });
    }
  } else {
    console.error("Could not load projects", projectResult.reason);
  }

  return (
    <main className="min-h-screen bg-bg text-text-primary">
      <header className="sticky top-0 z-20 border-b border-border-glass bg-bg/90 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-7xl items-center px-6">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 text-sm font-semibold text-text-secondary transition-colors hover:text-text-primary"
          >
            <ArrowLeft size={16} />
            Back to Josh&apos;s Product Lab
          </Link>
        </div>
      </header>

      <ProjectsGrid
        items={items}
        title="All work"
        description="Case studies, PRDs, teardowns, and projects."
      />
    </main>
  );
}
