import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

type RouteContext = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, context: RouteContext) {
  const { id } = await context.params;
  const body = await request.json().catch(() => ({}));
  const message = await prisma.message.update({
    where: { id },
    data: { read: Boolean(body.read) },
  });
  return NextResponse.json(message);
}

export async function DELETE(_request: Request, context: RouteContext) {
  const { id } = await context.params;
  await prisma.message.delete({ where: { id } });
  return NextResponse.json({ ok: true });
}
