/**
 * The site is split in two:
 * - GitHub Pages serves the public pages as a static export (PAGES_BUILD=1).
 * - Vercel runs the API, the database and /admin.
 */

/** True while building the static export for GitHub Pages. */
export const isPagesBuild = process.env.PAGES_BUILD === "1";

/** Path the static site is served under, e.g. "/portfolio". Empty on Vercel. */
export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Origin of the Vercel backend. Empty means same origin (local dev, or the Vercel site itself). */
export const apiUrl = (process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/$/, "");

/**
 * Prefix a root-relative asset path (like "/HaidarShokor_CV.pdf") with the base path.
 * next/link does this on its own; plain <a>, <img> and next/image do not.
 */
export function assetUrl(src: string): string;
export function assetUrl(src: string | null | undefined): string | null | undefined;
export function assetUrl(src: string | null | undefined) {
  if (!src || !src.startsWith("/") || src.startsWith("//")) return src;
  return `${basePath}${src}`;
}
