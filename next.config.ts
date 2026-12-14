import type { NextConfig } from "next";

/**
 * Two builds from one codebase:
 * - default: the full app on Vercel (API, database, /admin, and the public pages)
 * - PAGES_BUILD=1: a static export of the public pages for GitHub Pages
 *   (see .github/workflows/pages.yml, which removes the server-only routes first)
 */
const isPagesBuild = process.env.PAGES_BUILD === "1";

const nextConfig: NextConfig = {
  serverExternalPackages: ["@prisma/client", "bcryptjs"],
  images: {
    // GitHub Pages has no image optimizer, so serve the original files there.
    unoptimized: isPagesBuild,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
      },
      {
        protocol: "https",
        hostname: "*.public.blob.vercel-storage.com",
      },
      {
        protocol: "https",
        hostname: "*.blob.vercel-storage.com",
      },
    ],
  },
  ...(isPagesBuild
    ? {
        output: "export" as const,
        basePath: process.env.NEXT_PUBLIC_BASE_PATH || undefined,
        // Emit /work/index.html instead of /work.html, which GitHub Pages serves at /work/.
        trailingSlash: true,
      }
    : {}),
};

export default nextConfig;
