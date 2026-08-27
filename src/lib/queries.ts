import { prisma } from "@/lib/db";
import { parseJsonList } from "@/lib/utils";

export async function getProfile() {
  return prisma.profile.findUnique({ where: { id: "main" } });
}

export async function getPublishedProjects() {
  const projects = await prisma.project.findMany({
    where: { published: true },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });
  return projects.map(serializeProject);
}

export async function getFeaturedProjects() {
  const projects = await prisma.project.findMany({
    where: { published: true, featured: true },
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });
  return projects.map(serializeProject);
}

export async function getProjectBySlug(slug: string) {
  const project = await prisma.project.findUnique({ where: { slug } });
  if (!project || !project.published) return null;
  return serializeProject(project);
}

export async function getSiteBundle() {
  const [profile, projects, skills, experiences, services, testimonials] =
    await Promise.all([
      getProfile(),
      getPublishedProjects(),
      prisma.skill.findMany({ orderBy: [{ group: "asc" }, { sortOrder: "asc" }] }),
      prisma.experience.findMany({ orderBy: { sortOrder: "asc" } }),
      prisma.service.findMany({ orderBy: { sortOrder: "asc" } }),
      prisma.testimonial.findMany({ orderBy: { sortOrder: "asc" } }),
    ]);

  return {
    profile,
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
