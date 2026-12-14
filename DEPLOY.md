# Put this portfolio on the internet (free)

You do **not** need to pay. This uses Vercel’s free Hobby plan.

You will click through a few websites, copy a few secrets, and run a couple of commands. Budget about **20–30 minutes**. Read one step, do it, then go to the next.

---

## What each piece does (plain language)

| Name | What it is | Why you need it |
| --- | --- | --- |
| **GitHub** | An online folder for your code | Vercel reads your code from here |
| **Vercel** | Runs your website 24/7 | This is the free host |
| **Neon** | An online PostgreSQL database | Vercel cannot keep a SQLite file on disk |
| **Blob** | An online photo folder | Uploaded images would disappear on every deploy without this |

Your **computer** and the **live website** can share the **same** Neon database. That is the simplest setup.

---

## What you will have at the end

- A public site, something like `https://portfolio-xxxx.vercel.app`
- Studio login at `https://portfolio-xxxx.vercel.app/admin`
- Projects, about text, and contact form stored in Neon
- Profile / project photos stored in Blob

---

## Step 1 — GitHub account

1. Open [https://github.com](https://github.com)
2. Sign in, or click **Sign up** and create a free account
3. Confirm your email if GitHub asks

If you already use GitHub, skip this step.

---

## Step 2 — Put this project on GitHub

### 2a. Create an empty repository

1. On GitHub, click the **+** (top right) → **New repository**
2. **Repository name:** `portfolio` (any name is fine)
3. Leave it **Public** (needed for the free Vercel hobby flow) or **Private** (also works)
4. **Do not** tick “Add a README”
5. Click **Create repository**

### 2b. Send your code from this computer

Open a terminal **in this project folder** (`Portfolio`) and run these commands. Replace `YOUR_GITHUB_USERNAME` with your GitHub username.

```bash
git init
git add .
git commit -m "Prepare portfolio for Vercel"
git branch -M main
git remote add origin https://github.com/YOUR_GITHUB_USERNAME/portfolio.git
git push -u origin main
```

GitHub may ask you to sign in in the browser.

**Never commit `.env`.** This project already ignores it. That file has your passwords.

---

## Step 3 — Create a free database (Neon)

1. Open [https://console.neon.tech](https://console.neon.tech)
2. Click **Sign up** → choose **Continue with GitHub** (easiest)
3. Create a project:
   - **Name:** `portfolio` (or anything)
   - **Region:** pick one close to you (for example Frankfurt or a US region)
   - Keep the free plan
4. When the project exists, open the **Dashboard** / **Connection details**
5. You need two connection strings:
   - **Pooled** (sometimes labeled for serverless / Prisma). The host often contains `-pooler`
   - **Direct** (no `-pooler`)
6. If Neon only shows **one** URL, copy that same URL into **both** places in the next step

Keep this tab open.

---

## Step 4 — Point this computer at Neon

1. Open the `.env` file in this project
2. Replace the old SQLite line (`file:./dev.db`) with Postgres URLs from Neon:

```env
DATABASE_URL="paste-the-POOLED-url-here"
DIRECT_URL="paste-the-DIRECT-url-here"
```

3. Keep `AUTH_SECRET`, `ADMIN_EMAIL`, and `ADMIN_PASSWORD` as they are (you will paste the same values into Vercel later)
4. Save the file

Then in the project folder run:

```bash
pnpm install
pnpm db:setup
pnpm dev
```

Open [http://127.0.0.1:3000](http://127.0.0.1:3000). The site should load with your projects.

Studio: [http://127.0.0.1:3000/admin](http://127.0.0.1:3000/admin)

- Email: whatever you set as `ADMIN_EMAIL` (default `admin@local`)
- Password: whatever you set as `ADMIN_PASSWORD`

If `db:setup` errors:

- The URL must start with `postgresql://` or `postgres://`
- Both `DATABASE_URL` and `DIRECT_URL` must be set
- Copy the string again from Neon; do not add extra quotes inside the quotes

Your old local file `prisma/dev.db` is no longer used. `pnpm db:setup` puts the same starter content into Neon. You will re-upload your photo after Blob is connected (step 8).

---

## Step 5 — Sign up for Vercel and import the repo

1. Open [https://vercel.com](https://vercel.com)
2. Click **Sign up** → **Continue with GitHub**
3. Allow Vercel to see your GitHub account
4. Click **Add New…** → **Project**
5. Find the `portfolio` repository → **Import**

### Environment variables (do this before the first Deploy)

On the import screen, open **Environment Variables** and add **each** of these. Use the **same values** as your local `.env`.

| Name | Value |
| --- | --- |
| `DATABASE_URL` | Neon **pooled** URL |
| `DIRECT_URL` | Neon **direct** URL |
| `AUTH_SECRET` | Same as `.env` |
| `ADMIN_EMAIL` | Same as `.env` |
| `ADMIN_PASSWORD` | Same as `.env` |
| `NEXT_PUBLIC_SITE_URL` | Leave as `http://localhost:3000` for now — you will change it after you know your Vercel URL |

Leave **Production**, **Preview**, and **Development** checked so every environment gets the values.

Click **Deploy**. The first build can take a couple of minutes.

When it finishes, Vercel shows a URL like `https://portfolio-abc123.vercel.app`. **Copy that URL.**

---

## Step 6 — Set the public site URL

1. In Vercel: your project → **Settings** → **Environment Variables**
2. Edit `NEXT_PUBLIC_SITE_URL`
3. Set it to your live URL, **no trailing slash**, for example:

```text
https://portfolio-abc123.vercel.app
```

4. Save
5. Go to **Deployments** → latest deployment → **⋯** → **Redeploy** → confirm

Also update `NEXT_PUBLIC_SITE_URL` in your local `.env` if you want sitemap/contact links to match production. For local `pnpm dev`, `http://localhost:3000` is still correct.

---

## Step 7 — Photo storage (Vercel Blob)

Without this, a photo you upload in Studio would vanish after the next deploy.

1. In Vercel: your project → **Storage**
2. Click **Create Database** / **Browse Storage** (wording varies)
3. Choose **Blob**
4. Name it `portfolio-images` (any name)
5. Create it on the **Hobby** (free) plan
6. **Connect** it to this project (Production + Preview + Development)
7. Vercel adds `BLOB_READ_WRITE_TOKEN` for you — you do not type it
8. **Redeploy** the project again (Deployments → Redeploy)

---

## Step 8 — Upload your photo on the live site

1. Open `https://YOUR-PROJECT.vercel.app/admin`
2. Log in with `ADMIN_EMAIL` / `ADMIN_PASSWORD`
3. Go to **Studio** (or the profile photo field)
4. Upload a photo **under 4MB** (JPG or PNG). The free plan rejects larger files
5. Save

That photo is now in Blob, so it survives deploys.

If upload says storage is not connected, Blob is not linked — repeat step 7 and redeploy.

---

## Step 9 — Check the live site

Visit:

- `/` home
- `/work` projects
- `/about`
- `/contact` (send yourself a test message, then check `/admin` → messages)

If the homepage is empty, the database was created but not seeded. On your computer, with Neon URLs in `.env`, run:

```bash
pnpm db:seed
```

That command is safe if projects already exist: it updates admin + profile and does **not** wipe your work.

To **replace** all projects, experience, skills, and services with the content in `prisma/seed.ts` (this deletes edits made in `/admin`, including project cover images; the profile photo is kept):

```bash
SEED_RESET=1 pnpm db:seed
```

---

## Day-to-day after this

| You want to… | Do this |
| --- | --- |
| Change text / add a project | Log into live `/admin` and edit. No code needed |
| Change the design / code | Edit on your computer → `git add` → `git commit` → `git push`. Vercel deploys automatically |
| See the site on your computer | `pnpm dev` (`.env` still points at Neon) |
| Change the admin password | Change `ADMIN_PASSWORD` in `.env` **and** in Vercel env vars, then run `pnpm db:seed` and **Redeploy** |

---

## Optional: a custom domain later

In Vercel: **Settings** → **Domains** → add `yourname.com`. You will change DNS at wherever you bought the domain (Namecheap, Google Domains, etc.). Then set `NEXT_PUBLIC_SITE_URL` to `https://yourname.com` and redeploy.

You can stay on `*.vercel.app` forever. It is free.

---

## If something fails

**Build error: `DATABASE_URL` / `DIRECT_URL`**  
Those two Vercel env vars are missing or still look like `file:./dev.db`. Paste the Neon URLs.

**Build error: Prisma / SSL / connection**  
Use the Neon URL with `sslmode=require`. Try the **direct** URL in both `DATABASE_URL` and `DIRECT_URL` once, redeploy, then switch `DATABASE_URL` back to pooled if Neon gave you one.

**Site deploys but `/admin` login fails**  
`AUTH_SECRET` or `ADMIN_PASSWORD` on Vercel does not match what you seeded. Copy from `.env`, save env vars, run `pnpm db:seed`, redeploy.

**Photos upload then disappear**  
Blob is not connected, or you uploaded only on localhost without a blob token. Connect Blob, redeploy, upload again on the **live** `/admin`.

**“File too large”**  
Free Vercel requests max out around 4.5MB. Shrink the image (even a phone “medium” export is enough).

---

## What we changed in the code (and why)

- **PostgreSQL instead of SQLite** — Vercel’s disk is temporary; a `.db` file would reset
- **Vercel Blob for uploads** — same reason for photos
- **`prisma db push` during build** — creates tables automatically on first deploy
- **4MB upload cap** — matches the free plan’s request size limit

---

## GitHub Pages (public site) + Vercel (backend)

The public pages are served from GitHub Pages at `https://haidarsh.github.io/portfolio/`.
Vercel keeps running the database, the API and `/admin`.

| Piece | Lives on | Notes |
| --- | --- | --- |
| Home, work, about, contact pages | GitHub Pages | Static HTML, built by `.github/workflows/pages.yml` |
| Content for those pages | Vercel `/api/site` | Fetched once per build |
| Contact form | Vercel `/api/contact` | Called from the browser (CORS allows `haidarsh.github.io`) |
| `/admin`, uploads, login | Vercel | Unchanged |

**How content updates reach GitHub Pages:** each save in `/admin` asks GitHub to rerun the Pages workflow. The live site updates about 2 minutes later. You can also rerun it by hand under **Actions → Deploy to GitHub Pages → Run workflow**.

### One-time setup

1. GitHub repo → **Settings → Pages → Source: GitHub Actions**.
2. Create a token so Vercel can trigger rebuilds: GitHub → **Settings → Developer settings → Fine-grained tokens → Generate**. Repository access: only `portfolio`. Permission: **Contents: Read and write**.
3. Vercel → project → **Settings → Environment Variables** (Production):
   - `GITHUB_REPO` = `HaidarSh/portfolio`
   - `GITHUB_DISPATCH_TOKEN` = the token from step 2
   - `PUBLIC_SITE_URL` = `https://haidarsh.github.io/portfolio` (add this **after** the Pages site is live: it makes Vercel's public pages redirect to it)
4. Redeploy on Vercel.

After that, open the studio at `https://portfolio-rouge-seven-47.vercel.app/admin`.

### Building the static site locally

The workflow deletes `src/app/api`, `src/app/admin` and `src/proxy.ts` before building, so **do it in a copy of the project, never in your working folder**:

```bash
PAGES_BUILD=1 CONTENT_API_URL=https://portfolio-rouge-seven-47.vercel.app \
NEXT_PUBLIC_API_URL=https://portfolio-rouge-seven-47.vercel.app \
NEXT_PUBLIC_BASE_PATH=/portfolio next build   # output in out/
```

**Want the shorter `https://haidarsh.github.io/` (no `/portfolio`)?** Rename the repo to `HaidarSh.github.io`. The workflow picks up the new path on its own; then update `PUBLIC_SITE_URL` and `GITHUB_REPO` on Vercel.
