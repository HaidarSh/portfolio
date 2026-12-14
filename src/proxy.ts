import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";
import { jwtVerify } from "jose";

const COOKIE = "atelier_session";

/**
 * Where the public site lives (GitHub Pages), e.g. https://haidarsh.github.io/portfolio.
 * When set, public pages on Vercel redirect there; Vercel keeps /admin and /api.
 */
const PUBLIC_SITE_URL = process.env.PUBLIC_SITE_URL?.replace(/\/$/, "");

async function isAuthed(request: NextRequest) {
  const token = request.cookies.get(COOKIE)?.value;
  const secret = process.env.AUTH_SECRET;
  if (!token || !secret) return false;
  try {
    await jwtVerify(token, new TextEncoder().encode(secret));
    return true;
  } catch {
    return false;
  }
}

export async function proxy(request: NextRequest) {
  const { pathname, search } = request.nextUrl;
  const isAdmin = pathname === "/admin" || pathname.startsWith("/admin/");
  const isApi = pathname.startsWith("/api/");

  if (!isAdmin && !isApi) {
    if (PUBLIC_SITE_URL) {
      const target = pathname === "/" ? "/" : `${pathname.replace(/\/$/, "")}/`;
      return NextResponse.redirect(`${PUBLIC_SITE_URL}${target}${search}`, 308);
    }
    return NextResponse.next();
  }

  const authed = await isAuthed(request);

  if (pathname.startsWith("/api/admin") && !authed) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (isAdmin && pathname !== "/admin/login" && !authed) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin/login";
    return NextResponse.redirect(url);
  }

  if (pathname === "/admin/login" && authed) {
    const url = request.nextUrl.clone();
    url.pathname = "/admin";
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  // Everything except Next internals and files with an extension (images, the CV, sitemap.xml, ...).
  matcher: ["/((?!_next/|.*\\.[^/]+$).*)"],
};
