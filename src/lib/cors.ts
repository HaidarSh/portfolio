import { NextResponse } from "next/server";

/**
 * Origins allowed to call the public API from the browser (the GitHub Pages site).
 * Override with a comma-separated CORS_ORIGINS on Vercel.
 */
const allowed = (process.env.CORS_ORIGINS ?? "https://haidarsh.github.io")
  .split(",")
  .map((origin) => origin.trim().replace(/\/$/, ""))
  .filter(Boolean);

export function corsHeaders(request: Request): Record<string, string> {
  const origin = request.headers.get("origin");
  if (!origin || !allowed.includes(origin)) return {};
  return {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Access-Control-Max-Age": "86400",
    Vary: "Origin",
  };
}

export function preflight(request: Request) {
  return new NextResponse(null, { status: 204, headers: corsHeaders(request) });
}
