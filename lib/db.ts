import { neon } from "@neondatabase/serverless";
import type { ContentItem, ContentKind } from "@/lib/content";

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL environment variable is not set");
}

export const sql = neon(process.env.DATABASE_URL);

// ─── Types ────────────────────────────────────────────────────────────────────

export interface SiteConfig {
  key: string;
  value: string;
}

export interface Project {
  id: number;
  title: string;
  label: string;
  headline: string;
  description: string;
  slug: string;
  external_link: string | null;
  is_featured: boolean;
  sort_order: number;
  cover_mime: string | null;
  cover_version: string | null;
  created_at: string;
}

export interface ProjectCover {
  cover_mime: string;
  cover_data: string;
}

export type NewProject = Omit<
  Project,
  "id" | "created_at" | "cover_version"
> & { cover_data?: string | null };

export type UpdatedProject = Partial<
  Omit<Project, "id" | "created_at" | "cover_version">
> & { cover_data?: string | null };

export interface SocialLink {
  id: number;
  platform: string;
  url: string;
  sort_order: number;
}

export interface NewContentItem {
  title: string;
  author: string;
  slug: string;
  kind: ContentKind;
  pdf_filename: string;
  pdf_size: number;
  pdf_data: string;
  cover_mime: string;
  cover_data: string;
}

export interface UpdatedContentItem {
  title: string;
  author: string;
  slug: string;
  kind: ContentKind;
  pdf_filename?: string;
  pdf_size?: number;
  pdf_data?: string;
  cover_mime?: string;
  cover_data?: string;
}

export async function getAllContentItems(): Promise<ContentItem[]> {
  return (await sql`
    SELECT id, title, author, slug, kind, pdf_filename, pdf_size, cover_mime,
           md5(cover_data) AS cover_version, created_at
    FROM content_items
    ORDER BY created_at DESC
  `) as ContentItem[];
}

export async function getContentItemBySlug(slug: string): Promise<ContentItem | null> {
  const rows = await sql`
    SELECT id, title, author, slug, kind, pdf_filename, pdf_size, cover_mime,
           md5(cover_data) AS cover_version, created_at
    FROM content_items WHERE slug = ${slug}
  `;
  return (rows[0] as ContentItem) ?? null;
}

export async function getContentMedia(
  slug: string,
  media: "pdf_data" | "cover_data"
): Promise<string | null> {
  const rows =
    media === "pdf_data"
      ? await sql`SELECT pdf_data AS data FROM content_items WHERE slug = ${slug}`
      : await sql`SELECT cover_data AS data FROM content_items WHERE slug = ${slug}`;
  return (rows[0]?.data as string) ?? null;
}

export async function createContentItem(data: NewContentItem): Promise<ContentItem> {
  const rows = await sql`
    INSERT INTO content_items
      (title, author, slug, kind, pdf_filename, pdf_size, pdf_data, cover_mime, cover_data)
    VALUES
      (${data.title}, ${data.author}, ${data.slug}, ${data.kind}, ${data.pdf_filename},
       ${data.pdf_size}, ${data.pdf_data}, ${data.cover_mime}, ${data.cover_data})
    RETURNING id, title, author, slug, kind, pdf_filename, pdf_size, cover_mime,
              md5(cover_data) AS cover_version, created_at
  `;
  return rows[0] as ContentItem;
}

export async function updateContentItem(
  currentSlug: string,
  data: UpdatedContentItem
): Promise<ContentItem> {
  const rows = await sql`
    UPDATE content_items
    SET title = ${data.title},
        author = ${data.author},
        slug = ${data.slug},
        kind = ${data.kind},
        pdf_filename = COALESCE(${data.pdf_filename ?? null}, pdf_filename),
        pdf_size = COALESCE(${data.pdf_size ?? null}, pdf_size),
        pdf_data = COALESCE(${data.pdf_data ?? null}, pdf_data),
        cover_mime = COALESCE(${data.cover_mime ?? null}, cover_mime),
        cover_data = COALESCE(${data.cover_data ?? null}, cover_data)
    WHERE slug = ${currentSlug}
    RETURNING id, title, author, slug, kind, pdf_filename, pdf_size, cover_mime,
              md5(cover_data) AS cover_version, created_at
  `;
  return rows[0] as ContentItem;
}

export async function deleteContentItem(slug: string): Promise<void> {
  await sql`DELETE FROM content_items WHERE slug = ${slug}`;
}

// ─── site_config helpers ──────────────────────────────────────────────────────

export async function getAllConfig(): Promise<Record<string, string>> {
  const rows = await sql`SELECT key, value FROM site_config`;
  const config = Object.fromEntries(rows.map((r) => [r.key, r.value]));
  if (
    config.currently_targeting ===
    "APM / Founder's Office Internships (Summer/Fall 2026)"
  ) {
    config.currently_targeting = "APM / Founder's Office Internships";
  }
  return config;
}

export async function getConfigValue(key: string): Promise<string | null> {
  const rows = await sql`SELECT value FROM site_config WHERE key = ${key}`;
  return rows[0]?.value ?? null;
}

export async function upsertConfig(key: string, value: string): Promise<void> {
  await sql`
    INSERT INTO site_config (key, value)
    VALUES (${key}, ${value})
    ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value
  `;
}

// ─── project helpers ──────────────────────────────────────────────────────────

export async function getAllProjects(): Promise<Project[]> {
  return (await sql`
    SELECT id, title, label, headline, description, slug, external_link,
           is_featured, sort_order, cover_mime, md5(cover_data) AS cover_version,
           created_at
    FROM projects ORDER BY sort_order ASC, created_at DESC
  `) as Project[];
}

export async function getFeaturedProjects(): Promise<Project[]> {
  return (await sql`
    SELECT id, title, label, headline, description, slug, external_link,
           is_featured, sort_order, cover_mime, md5(cover_data) AS cover_version,
           created_at
    FROM projects WHERE is_featured = true ORDER BY sort_order ASC
  `) as Project[];
}

export async function getProjectBySlug(slug: string): Promise<Project | null> {
  const rows = await sql`
    SELECT id, title, label, headline, description, slug, external_link,
           is_featured, sort_order, cover_mime, md5(cover_data) AS cover_version,
           created_at
    FROM projects WHERE slug = ${slug}
  `;
  return (rows[0] as Project) ?? null;
}

export async function getProjectCover(id: number): Promise<ProjectCover | null> {
  const rows = await sql`
    SELECT cover_mime, cover_data FROM projects
    WHERE id = ${id} AND cover_data IS NOT NULL
  `;
  return (rows[0] as ProjectCover) ?? null;
}

export async function createProject(
  data: NewProject
): Promise<Project> {
  const rows = await sql`
    INSERT INTO projects
      (title, label, headline, description, slug, external_link, is_featured, sort_order, cover_mime, cover_data)
    VALUES (
      ${data.title},
      ${data.label},
      ${data.headline},
      ${data.description},
      ${data.slug},
      ${data.external_link},
      ${data.is_featured},
      ${data.sort_order},
      ${data.cover_mime},
      ${data.cover_data ?? null}
    )
    RETURNING id, title, label, headline, description, slug, external_link,
              is_featured, sort_order, cover_mime, md5(cover_data) AS cover_version,
              created_at
  `;
  return rows[0] as Project;
}

export async function updateProject(
  id: number,
  data: UpdatedProject
): Promise<Project> {
  const rows = await sql`
    UPDATE projects SET
      title        = COALESCE(${data.title ?? null}, title),
      label        = COALESCE(${data.label ?? null}, label),
      headline     = COALESCE(${data.headline ?? null}, headline),
      description  = COALESCE(${data.description ?? null}, description),
      slug         = COALESCE(${data.slug ?? null}, slug),
      external_link = ${data.external_link !== undefined ? data.external_link : null},
      is_featured  = COALESCE(${data.is_featured ?? null}, is_featured),
      sort_order   = COALESCE(${data.sort_order ?? null}, sort_order),
      cover_mime   = COALESCE(${data.cover_mime ?? null}, cover_mime),
      cover_data   = COALESCE(${data.cover_data ?? null}, cover_data)
    WHERE id = ${id}
    RETURNING id, title, label, headline, description, slug, external_link,
              is_featured, sort_order, cover_mime, md5(cover_data) AS cover_version,
              created_at
  `;
  return rows[0] as Project;
}

export async function deleteProject(id: number): Promise<void> {
  await sql`DELETE FROM projects WHERE id = ${id}`;
}

// ─── social_links helpers ─────────────────────────────────────────────────────

export async function getAllSocialLinks(): Promise<SocialLink[]> {
  return (await sql`
    SELECT * FROM social_links ORDER BY sort_order ASC
  `) as SocialLink[];
}

export async function upsertSocialLink(
  id: number | null,
  platform: string,
  url: string,
  sort_order: number
): Promise<SocialLink> {
  if (id) {
    const rows = await sql`
      UPDATE social_links SET platform = ${platform}, url = ${url}, sort_order = ${sort_order}
      WHERE id = ${id} RETURNING *
    `;
    return rows[0] as SocialLink;
  } else {
    const rows = await sql`
      INSERT INTO social_links (platform, url, sort_order)
      VALUES (${platform}, ${url}, ${sort_order})
      RETURNING *
    `;
    return rows[0] as SocialLink;
  }
}

export async function deleteSocialLink(id: number): Promise<void> {
  await sql`DELETE FROM social_links WHERE id = ${id}`;
}
