# Haidar Sh. — Atelier

A cinematic full-stack portfolio with a private studio (CMS) so new work can go live without touching code.

## Deploy for free (Vercel)

This project is set up for **Vercel Hobby** (the free plan):

- PostgreSQL on [Neon](https://console.neon.tech) (free)
- Image uploads on [Vercel Blob](https://vercel.com/docs/storage/vercel-blob) (free allowance)

If you have never deployed a site before, follow **[DEPLOY.md](./DEPLOY.md)** from top to bottom. It is written as click-by-click steps.

## Local setup (after Neon exists)

```bash
cp .env.example .env
# paste DATABASE_URL and DIRECT_URL from Neon
# set ADMIN_PASSWORD and AUTH_SECRET
npm install
npm run db:setup
npm run dev
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000).

Studio: [http://127.0.0.1:3000/admin](http://127.0.0.1:3000/admin)

Default login (change in `.env` then re-run `npm run db:seed`):

- email: `admin@local`
- password: `Atelier2026!`

Use the **same** Neon database locally and on Vercel so you do not maintain two copies.

## Adding projects later

Use either path:

1. **Studio UI** — `/admin/projects/new`
   - Title, slug, year, role, client, category
   - Summary, long description, challenge / approach / outcome
   - Cover image, gallery, accent color, tags
   - Featured (home) and published (public) toggles
2. **API** — `POST /api/admin/projects` with the same JSON (must be signed in)

Drafts stay off the public site until `published` is on.

On the live site, upload photos in Studio **after** Vercel Blob is connected. Keep files under **4MB** (free-plan request limit).

## Stack

Next.js 16, React 19, Tailwind CSS 4, Prisma 6, PostgreSQL (Neon), Vercel Blob, Motion, Lenis.
