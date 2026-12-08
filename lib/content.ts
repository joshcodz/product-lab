export type ContentKind = "Case Study" | "PRD" | "Teardown";

export interface ContentItem {
  id: number;
  title: string;
  author: string;
  slug: string;
  kind: ContentKind;
  pdf_filename: string;
  pdf_size: number;
  cover_mime: string;
  cover_version: string;
  created_at: string;
}

export const CONTENT_KINDS: ContentKind[] = ["Case Study", "PRD", "Teardown"];
