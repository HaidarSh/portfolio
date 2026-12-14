import { prisma } from "@/lib/db";
import { isPagesBuild } from "@/lib/site";
import { parseJsonList } from "@/lib/utils";

/*
 * On Vercel (and locally) these read the database directly.
 * In the GitHub Pages build there is no database: everything comes from the
 * Vercel API (/api/site) once, at build time.
 */

type SiteBundle = Awaited<ReturnType<typeof loadSiteBundleFromDb>>;

let remoteBundle: Promise<SiteBundle> | undefined;

function reviveDates(_key: string, value: unknown) {
  if (typeof value === "string" && /At$/.test(_key) && !Number.isNaN(Date.parse(value))) {
    return new Date(value);
  }
  return value;
}

function getRemoteBundle(): Promise<SiteBundle> {
  remoteBundle ??= (async () => {
    const base = (process.env.CONTENT_API_URL ?? process.env.NEXT_PUBLIC_API_URL ?? "").replace(/\/$/, "");
    if (!base) throw new Error("CONTENT_API_URL is not set for the GitHub Pages build.");
    // Static export only allows cached fetches. CI starts from a clean cache, so each build is fresh.
    const response = await fetch(`${base}/api/site`, { cache: "force-cache" });
    if (!response.ok) {
      throw new Error(`Could not load site content from ${base}/api/site (HTTP ${response.status}).`);
    }
    return JSON.parse(await response.text(), reviveDates) as SiteBundle;
  })();
  return remoteBundle;
}

export async function getProfile() {
  if (isPagesBuild) return (await getRemoteBundle()).profile;
  return prisma.profile.findUnique({ where: { id: "main" } });
}

export async function getPublishedProjects() {
  if (isPagesBuild) return (await getRemoteBundle()).projects;
  const projects = await prisma.project.findMany({
    where: { published: true },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });
  return projects.map(serializeProject);
}

export async function getFeaturedProjects() {
  if (isPagesBuild) return (await getRemoteBundle()).featured;
  const projects = await prisma.project.findMany({
    where: { published: true, featured: true },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });
  return projects.map(serializeProject);
}

export async function getProjectBySlug(slug: string) {
  if (isPagesBuild) {
    return (await getRemoteBundle()).projects.find((project) => project.slug === slug) ?? null;
  }
  const project = await prisma.project.findUnique({ where: { slug } });
  if (!project || !project.published) return null;
  return serializeProject(project);
}

export async function getSiteBundle(): Promise<SiteBundle> {
  if (isPagesBuild) return getRemoteBundle();
  return loadSiteBundleFromDb();
}

/** Public content only. Served to the GitHub Pages build by /api/site. */
async function loadSiteBundleFromDb() {
  const [profile, projects, skills, experiences, services, testimonials] =
    await Promise.all([
      prisma.profile.findUnique({ where: { id: "main" } }),
      prisma.project
        .findMany({
          where: { published: true },
          orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
        })
        .then((rows) => rows.map(serializeProject)),
      prisma.skill.findMany({ orderBy: [{ group: "asc" }, { sortOrder: "asc" }] }),
      prisma.experience.findMany({ orderBy: { sortOrder: "asc" } }),
      prisma.service.findMany({ orderBy: { sortOrder: "asc" } }),
      prisma.testimonial.findMany({ orderBy: { sortOrder: "asc" } }),
    ]);

  return {
    // The phone number is never shown on the site, so keep it out of the public API.
    profile: profile ? { ...profile, phone: null } : null,
    projects,
    featured: projects.filter((project) => project.featured),
    skills,
    experiences,
    services,
    testimonials,
  };
}

export function serializeProject(project: {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  year: string;
  role: string;
  client: string | null;
  category: string;
  summary: string;
  description: string;
  challenge: string | null;
  solution: string | null;
  outcome: string | null;
  liveUrl: string | null;
  repoUrl: string | null;
  coverImage: string | null;
  coverAccent: string;
  gallery: string;
  tags: string;
  featured: boolean;
  published: boolean;
  sortOrder: number;
  createdAt: Date;
  updatedAt: Date;
}) {
  return {
    ...project,
    tags: parseJsonList(project.tags),
    gallery: parseJsonList(project.gallery),
  };
}

export type SerializedProject = ReturnType<typeof serializeProject>;
