import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { projectSchema } from "@/lib/validators";
import { serializeProject } from "@/lib/queries";
import { slugify } from "@/lib/utils";

type RouteContext = { params: Promise<{ id: string }> };

export async function GET(_request: Request, context: RouteContext) {
  const { id } = await context.params;
  const project = await prisma.project.findUnique({ where: { id } });
  if (!project) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(serializeProject(project));
}

export async function PUT(request: Request, context: RouteContext) {
  const { id } = await context.params;
  const existing = await prisma.project.findUnique({ where: { id } });
  if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const body = await request.json().catch(() => null);
  const parsed = projectSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Check the project fields and try again." }, { status: 400 });
  }

  const data = parsed.data;
  const slug = slugify(data.slug || data.title);
  const clash = await prisma.project.findFirst({ where: { slug, NOT: { id } } });
  if (clash) {
    return NextResponse.json({ error: "That slug is already in use." }, { status: 409 });
  }

  const project = await prisma.project.update({
    where: { id },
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
      sortOrder: data.sortOrder ?? existing.sortOrder,
    },
  });

  revalidatePath("/");
  revalidatePath("/work");
  revalidatePath(`/work/${existing.slug}`);
  revalidatePath(`/work/${project.slug}`);

  return NextResponse.json(serializeProject(project));
}

export async function DELETE(_request: Request, context: RouteContext) {
  const { id } = await context.params;
  const existing = await prisma.project.findUnique({ where: { id } });
  if (!existing) return NextResponse.json({ error: "Not found" }, { status: 404 });

  await prisma.project.delete({ where: { id } });
  revalidatePath("/");
  revalidatePath("/work");
  revalidatePath(`/work/${existing.slug}`);

  return NextResponse.json({ ok: true });
}
