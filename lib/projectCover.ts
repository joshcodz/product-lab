const MAX_PROJECT_COVER_SIZE = 3 * 1024 * 1024;
const PROJECT_COVER_TYPES = ["image/jpeg", "image/png", "image/webp"];

export interface ProjectCoverUpload {
  cover_mime: string;
  cover_data: string;
}

export async function validateProjectCover(
  value: FormDataEntryValue | null
): Promise<{ cover: ProjectCoverUpload | null; error?: string }> {
  if (value === null) return { cover: null };
  if (typeof value === "string" || value.size === 0 || value.size > MAX_PROJECT_COVER_SIZE) {
    return { cover: null, error: "Choose a cover image up to 3 MB." };
  }
  if (!PROJECT_COVER_TYPES.includes(value.type)) {
    return { cover: null, error: "Cover image must be a JPEG, PNG, or WebP." };
  }

  const bytes = new Uint8Array(await value.arrayBuffer());
  const validImage =
    (value.type === "image/png" &&
      bytes.length >= 8 &&
      bytes.slice(0, 8).join(",") === "137,80,78,71,13,10,26,10") ||
    (value.type === "image/jpeg" &&
      bytes.length >= 3 &&
      bytes[0] === 0xff &&
      bytes[1] === 0xd8 &&
      bytes[2] === 0xff) ||
    (value.type === "image/webp" &&
      bytes.length >= 12 &&
      String.fromCharCode(...bytes.slice(0, 4)) === "RIFF" &&
      String.fromCharCode(...bytes.slice(8, 12)) === "WEBP");

  if (!validImage) {
    return { cover: null, error: "The cover image file is invalid." };
  }

  return {
    cover: {
      cover_mime: value.type,
      cover_data: Buffer.from(bytes).toString("base64"),
    },
  };
}
