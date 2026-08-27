import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import {
  experienceSchema,
  serviceSchema,
  skillSchema,
  testimonialSchema,
} from "@/lib/validators";

type RouteContext = { params: Promise<{ collection: string; id: string }> };

function revalidate() {
  revalidatePath("/");
  revalidatePath("/about");
}

export async function PUT(request: Request, context: RouteContext) {
  const { collection, id } = await context.params;
  const body = await request.json().catch(() => null);

  if (collection === "skills") {
    const parsed = skillSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Invalid record." }, { status: 400 });
    const record = await prisma.skill.update({ where: { id }, data: parsed.data });
    revalidate();
    return NextResponse.json(record);
  }

  if (collection === "experiences") {
    const parsed = experienceSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Invalid record." }, { status: 400 });
    const record = await prisma.experience.update({ where: { id }, data: parsed.data });
    revalidate();
    return NextResponse.json(record);
  }

  if (collection === "services") {
    const parsed = serviceSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Invalid record." }, { status: 400 });
    const record = await prisma.service.update({ where: { id }, data: parsed.data });
    revalidate();
    return NextResponse.json(record);
  }

  if (collection === "testimonials") {
    const parsed = testimonialSchema.safeParse(body);
    if (!parsed.success) return NextResponse.json({ error: "Invalid record." }, { status: 400 });
    const record = await prisma.testimonial.update({ where: { id }, data: parsed.data });
    revalidate();
    return NextResponse.json(record);
  }

  return NextResponse.json({ error: "Unknown collection." }, { status: 400 });
}

export async function DELETE(_request: Request, context: RouteContext) {
  const { collection, id } = await context.params;

  if (collection === "skills") await prisma.skill.delete({ where: { id } });
  else if (collection === "experiences") await prisma.experience.delete({ where: { id } });
  else if (collection === "services") await prisma.service.delete({ where: { id } });
  else if (collection === "testimonials") await prisma.testimonial.delete({ where: { id } });
  else return NextResponse.json({ error: "Unknown collection." }, { status: 400 });

  revalidate();
  return NextResponse.json({ ok: true });
}
