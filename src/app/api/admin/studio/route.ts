import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import {
  experienceSchema,
  serviceSchema,
  skillSchema,
  testimonialSchema,
} from "@/lib/validators";

function revalidate() {
  revalidatePath("/");
  revalidatePath("/about");
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const collection = String(body?.collection ?? "");
  const data = body?.data;

  if (collection === "skills") {
    const parsed = skillSchema.safeParse(data);
    if (!parsed.success) return NextResponse.json({ error: "Invalid record." }, { status: 400 });
    const record = await prisma.skill.create({ data: parsed.data });
    revalidate();
    return NextResponse.json(record, { status: 201 });
  }

  if (collection === "experiences") {
    const parsed = experienceSchema.safeParse(data);
    if (!parsed.success) return NextResponse.json({ error: "Invalid record." }, { status: 400 });
    const record = await prisma.experience.create({ data: parsed.data });
    revalidate();
    return NextResponse.json(record, { status: 201 });
  }

  if (collection === "services") {
    const parsed = serviceSchema.safeParse(data);
    if (!parsed.success) return NextResponse.json({ error: "Invalid record." }, { status: 400 });
    const record = await prisma.service.create({ data: parsed.data });
    revalidate();
    return NextResponse.json(record, { status: 201 });
  }

  if (collection === "testimonials") {
    const parsed = testimonialSchema.safeParse(data);
    if (!parsed.success) return NextResponse.json({ error: "Invalid record." }, { status: 400 });
    const record = await prisma.testimonial.create({ data: parsed.data });
    revalidate();
    return NextResponse.json(record, { status: 201 });
  }

  return NextResponse.json({ error: "Unknown collection." }, { status: 400 });
}
