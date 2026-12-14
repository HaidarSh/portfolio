import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { contactSchema } from "@/lib/validators";
import { corsHeaders, preflight } from "@/lib/cors";

export const OPTIONS = preflight;

export async function POST(request: Request) {
  const headers = corsHeaders(request);
  const body = await request.json().catch(() => null);
  const parsed = contactSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json({ error: "Please complete the form with a real message." }, { status: 400, headers });
  }

  if (parsed.data.company) {
    return NextResponse.json({ ok: true }, { headers });
  }

  await prisma.message.create({
    data: {
      name: parsed.data.name,
      email: parsed.data.email,
      subject: parsed.data.subject || null,
      body: parsed.data.message,
    },
  });

  return NextResponse.json({ ok: true }, { headers });
}
