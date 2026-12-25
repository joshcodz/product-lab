import Hero from "@/components/hero/Hero";
import ProjectsGrid from "@/components/work/ProjectsGrid";
import AboutWindow from "@/components/about/AboutWindow";
import FooterSection from "@/components/footer/FooterSection";
import AchievementsSection from "@/components/AchievementsSection";
import BlogShortcut from "@/components/BlogShortcut";
import { getAllConfig, getAllContentItems, getAllProjects } from "@/lib/db";
import { DEFAULT_SITE_CONFIG } from "@/lib/siteDefaults";
import type { FolderData, FolderColor } from "@/components/hero/DesktopFolder";

export const revalidate = 0;

export default async function HomePage() {
  let config = DEFAULT_SITE_CONFIG;
  try {
    const dbConfig = await getAllConfig();
    config = { ...DEFAULT_SITE_CONFIG, ...dbConfig };
    if (config.hero_cta_url === "#projects" || config.hero_cta_url === "#work") {
      config.hero_cta_url = "/work";
    }
  } catch (err) {
    console.warn("Could not query DB in HomePage, using defaults", err);
  }

  let workItems: {
    id: string;
    title: string;
    description: string;
    kind: string;
    href: string;
    coverUrl?: string;
  }[] = [];
  let folders: FolderData[] = [];
  const [projectResult, contentResult] = await Promise.allSettled([
    getAllProjects(),
    getAllContentItems(),
  ]);
  const projects =
    projectResult.status === "fulfilled" ? projectResult.value : [];
  const contentItems =
    contentResult.status === "fulfilled" ? contentResult.value : [];
  if (projectResult.status === "rejected") {
    console.warn("Could not load projects", projectResult.reason);
  }
  if (contentResult.status === "rejected") {
    console.warn("Could not load published content", contentResult.reason);
  }
  const colors: FolderColor[] = ["teal", "violet", "mint", "sky", "coral", "amber"];
  folders = [
    ...contentItems.map((item, index) => ({
      id: `content-${item.id}`,
      slug: item.slug,
      label: item.title,
      kind: item.kind,
      author: item.author,
      iconName: item.kind === "Case Study" ? "BarChart3" as const : item.kind === "PRD" ? "Zap" as const : "Search" as const,
      color: colors[index % colors.length] || "teal",
      coverUrl: `/api/content/${item.slug}/cover?v=${item.cover_version}`,
      outcome: `${item.kind} by ${item.author}`,
      metric: item.kind,
    })),
    ...projects.map((project, index) => ({
      id: `project-${project.id}`,
      slug: project.slug,
      label: project.title,
      kind: "Project" as const,
      author: "Project",
      iconName: "Building2" as const,
      color: colors[(contentItems.length + index) % colors.length] || "teal",
      outcome: project.headline || project.description,
      metric: project.label || "Project",
      ...(project.cover_version
        ? {
            coverUrl: `/api/projects/${project.id}/cover?v=${project.cover_version}`,
          }
        : {}),
      ...(project.cover_version
        ? {
            coverUrl: `/api/projects/${project.id}/cover?v=${project.cover_version}`,
          }
        : {}),
    })),
  ];
  workItems = folders.map((folder) => ({
    id: folder.id,
    title: folder.label,
    description: folder.outcome,
    kind: folder.kind,
    href: `/work/${folder.slug}`,
    ...(folder.coverUrl
      ? { coverUrl: folder.coverUrl }
      : folder.slug === "founders-club"
      ? {
          coverUrl:
            "/images/projects/founders-club/IMG_20260804_140658606_HDR (1).jpg",
        }
      : {}),
    ...(folder.id.startsWith("content-")
      ? {
          coverUrl: `/api/content/${folder.slug}/cover?v=${
            contentItems.find((item) => item.slug === folder.slug)?.cover_version ?? ""
          }`,
        }
      : {}),
  }));

  return (
    <main className="min-h-screen flex flex-col bg-bg text-text-primary selection:bg-accent/20 selection:text-accent">
      {/* ═══════════════════════════════════════════════════════
          1. HERO: Interactive Desktop OS
          ═══════════════════════════════════════════════════════ */}
      <Hero config={config} folders={folders} />

      {/* ═══════════════════════════════════════════════════════
          2. ALL WORK: Published documents and projects
          ═══════════════════════════════════════════════════════ */}
      <ProjectsGrid
        items={workItems}
        featuredLimit={6}
        archiveHref="/work"
      />

      {/* ═══════════════════════════════════════════════════════
          3. EXPERIENCE: Career timeline and achievements
          ═══════════════════════════════════════════════════════ */}
      <AchievementsSection />

      {/* ═══════════════════════════════════════════════════════
          4. JOURNAL: Short life-and-building update
          ═══════════════════════════════════════════════════════ */}
      <BlogShortcut />

      {/* ═══════════════════════════════════════════════════════
          5. ABOUT: "about-me.txt" Terminal / Notepad Window
          ═══════════════════════════════════════════════════════ */}
      <AboutWindow config={config} />

      {/* ═══════════════════════════════════════════════════════
          6. FOOTER / CONTACT: Big Typography & Social Hub
          ═══════════════════════════════════════════════════════ */}
      <FooterSection config={config} />
    </main>
  );
}
