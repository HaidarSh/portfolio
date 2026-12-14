import type { MetadataRoute } from "next";
import { getPublishedProjects } from "@/lib/queries";
import { isPagesBuild } from "@/lib/site";

// Prerendered at build time (required for the GitHub Pages static export).
export const dynamic = "force-static";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const projects = await getPublishedProjects();
  // The GitHub Pages build uses trailing slashes (/work/), so list the URLs that way.
  const end = isPagesBuild ? "/" : "";

  return [
    { url: `${base}${end}`, lastModified: new Date() },
    { url: `${base}/work${end}`, lastModified: new Date() },
    { url: `${base}/about${end}`, lastModified: new Date() },
    { url: `${base}/contact${end}`, lastModified: new Date() },
    ...projects.map((project) => ({
      url: `${base}/work/${project.slug}${end}`,
      lastModified: project.updatedAt,
    })),
  ];
}
