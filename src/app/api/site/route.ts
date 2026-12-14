import { NextResponse } from "next/server";
import { getSiteBundle } from "@/lib/queries";

// Public content for the GitHub Pages build. Always read fresh from the database.
export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(await getSiteBundle());
}
