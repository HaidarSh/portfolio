import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { projectSchema } from "@/lib/validators";
import { serializeProject } from "@/lib/queries";
import { slugify } from "@/lib/utils";

export async function GET() {
  const projects = await prisma.project.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "desc" }],
  });
  return NextResponse.json(projects.map(serializeProject));
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const parsed = projectSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Check the project fields and try again." }, { status: 400 });
  }

  const data = parsed.data;
  const slug = slugify(data.slug || data.title);
  const exists = await prisma.project.findUnique({ where: { slug } });
  if (exists) {
    return NextResponse.json({ error: "That slug is already in use." }, { status: 409 });
  }

  const project = await prisma.project.create({
    data: {
      title: data.title,
      slug,
      subtitle: data.subtitle,
      year: data.year,
      role: data.role,
      client: data.client || null,
      category: data.category,
      summary: data.summary,
      description: data.description,
      challenge: data.challenge || null,
      solution: data.solution || null,
      outcome: data.outcome || null,
      liveUrl: data.liveUrl || null,
      repoUrl: data.repoUrl || null,
      coverImage: data.coverImage || null,
      coverAccent: data.coverAccent,
      gallery: JSON.stringify(data.gallery ?? []),
      tags: JSON.stringify(data.tags ?? []),
      featured: data.featured ?? false,
      published: data.published ?? true,
      sortOrder: data.sortOrder ?? 0,
    },
  });

  revalidatePath("/");
  revalidatePath("/work");
  revalidatePath(`/work/${project.slug}`);

  return NextResponse.json(serializeProject(project), { status: 201 });
}
