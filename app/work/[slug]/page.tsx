import { notFound } from "next/navigation";
import type { Metadata } from "next";
import WorkItemView from "@/components/work/WorkItemView";
import FoundersClubCaseStudy from "@/components/work/FoundersClubCaseStudy";
import { getContentItemBySlug, getProjectBySlug } from "@/lib/db";

export const revalidate = 0;

interface Props {
  params: { slug: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  try {
    if (params.slug === "founders-club") {
      return {
        title: "Founders Club SRMIST: Operations & Quality Control | Josh's Product Lab",
        description: "How I helped turn a fast-moving student event machine into a repeatable, quality-checked operation.",
      };
    }

    const item = await getContentItemBySlug(params.slug);
    if (item) {
      return {
        title: `${item.title} | Josh's Product Lab`,
        description: `${item.kind} by ${item.author}`,
      };
    }

    const project = await getProjectBySlug(params.slug);
    if (project) {
      return {
        title: `${project.title} | Josh's Product Lab`,
        description: project.headline || project.description,
      };
    }
  } catch (error) {
    console.error("Could not load work item metadata", error);
  }

  return { title: "Work | Josh's Product Lab" };
}

export default async function WorkPage({ params }: Props) {
  try {
    if (params.slug === "founders-club") {
      return <FoundersClubCaseStudy />;
    }

    const item = await getContentItemBySlug(params.slug);
    if (item) {
      return (
        <WorkItemView
          item={{
            title: item.title,
            author: item.author,
            kind: item.kind,
            pdfUrl: `/api/content/${item.slug}/pdf`,
            coverUrl: `/api/content/${item.slug}/cover?v=${item.cover_version}`,
          }}
        />
      );
    }

    const project = await getProjectBySlug(params.slug);
    if (project) {
      return (
        <WorkItemView
          item={{
            title: project.title,
            author: "Project",
            kind: project.label || "Project",
            description: project.headline
              ? `${project.headline}\n\n${project.description}`
              : project.description,
            coverUrl: project.cover_version
              ? `/api/projects/${project.id}/cover?v=${project.cover_version}`
              : undefined,
            externalUrl: project.external_link,
          }}
        />
      );
    }
  } catch (error) {
    console.error("Could not load work item", error);
    throw error;
  }

  notFound();
}
