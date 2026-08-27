import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { put } from "@vercel/blob";

export const ALLOWED_IMAGE_TYPES = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/svg+xml",
]);

/** Vercel Hobby request body limit is ~4.5MB. Stay under it. */
export const MAX_UPLOAD_BYTES = 4 * 1024 * 1024;

export function validateImageFile(file: File): string | null {
  if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
    return "Unsupported file type. Use JPG, PNG, WebP, GIF, or SVG.";
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    return "File too large (4MB max on the free Vercel plan). Compress the image and try again.";
  }
  return null;
}

export async function saveUpload(file: File): Promise<string> {
  const ext = file.name.split(".").pop()?.toLowerCase() || "png";
  const filename = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const token = process.env.BLOB_READ_WRITE_TOKEN;

  if (process.env.VERCEL && !token) {
    throw new Error(
      "Photo storage is not connected. In Vercel: Storage → Blob → Create → connect this project, then Redeploy.",
    );
  }

  if (token) {
    const blob = await put(`uploads/${filename}`, file, {
      access: "public",
      token,
      addRandomSuffix: false,
    });
    return blob.url;
  }

  const dir = path.join(process.cwd(), "public", "uploads");
  await mkdir(dir, { recursive: true });
  await writeFile(path.join(dir, filename), Buffer.from(await file.arrayBuffer()));
  return `/uploads/${filename}`;
}
