# Chintha Sai Charan — Portfolio + Private Admin Panel (Supabase)

A fast, responsive, accessible portfolio built with **React**, **JavaScript**, **Vite**, **Tailwind CSS v4**, **Framer Motion**, and **Supabase** (live database + Auth + Row Level Security).

## Architecture

- **Public Portfolio (`/`)** — Fetches **Profile**, **Projects**, **Internships**, **Hackathons**, **Certifications**, **Achievements**, and **Skills** live from Supabase with loading skeletons, **Featured first** sorting, and **Show More / Show Less** toggles. Also logs privacy-friendly page views & resume clicks.
- **Private Admin Panel (`/admin` or `/admin.html`)** — Separate Vite entry point protected by **Supabase Auth** (owner email only) and PostgreSQL **Row Level Security (RLS)** with 9 tabs: **Analytics** (views & resume clicks chart), **Profile** (edit details + Photo & Resume PDF upload to Supabase Storage), **Projects**, **Internships**, **Hackathons**, **Certifications**, **Achievements**, **Skills** (all with Add / Edit / Delete / **Show-Hide** toggle / **Featured** toggle / **Drag-to-reorder**), and **Messages** (private contact inbox).
- **Footer Link** — Small **Admin Login** link in the footer only (not in the main navbar).

## Local Setup

```bash
# 1. Install dependencies
npm install

# 2. Copy env template and fill in your Supabase URL + ANON key (never commit .env)
cp .env.example .env

# 3. Start development server
#    Public: http://localhost:5173/
#    Admin:  http://localhost:5173/admin
npm run dev

# 4. Build production bundle (builds both index.html and admin.html)
npm run build
```

## Supabase Setup (Free Tier)

1. Create a free project at [supabase.com](https://supabase.com).
2. Open **SQL Editor → New query** and run the SQL scripts in order:
   - [supabase/schema.sql](supabase/schema.sql) — creates `certifications`, `achievements`, `projects`, and `skills` tables with indexes, `updated_at` triggers, strict RLS policies, and initial seed data.
   - [supabase/messages.sql](supabase/messages.sql) — creates the private contact `messages` table (public `INSERT`, admin-only `SELECT`/`UPDATE`/`DELETE`).
   - [supabase/upgrade_v2.sql](supabase/upgrade_v2.sql) — adds `featured` & `is_visible` toggles, `internships`, `hackathons`, `site_profile`, `analytics_events`, and the `portfolio-assets` storage bucket for Photo/Resume uploads.
3. Open **Authentication → Sign In / Providers → Email** and **turn off "Enable Sign Ups"** (or disable new user sign-ups).
4. Open **Authentication → Users → Add user → Create new user**:
   - Email: `saicharan.chintha2889@gmail.com`
   - Password: choose a strong password
   - Check **Auto Confirm User**
5. Open **Project Settings → API** and copy:
   - **Project URL** → `VITE_SUPABASE_URL`
   - **`anon` `public` key** → `VITE_SUPABASE_ANON_KEY`
   - *(NEVER copy or commit the `service_role` key!)*

## Deployment

### Vercel (Recommended)
1. In Vercel → **Project Settings → Environment Variables**, add:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
   - `VITE_ADMIN_EMAIL` (`saicharan.chintha2889@gmail.com`)
2. Push to `main` (or trigger a **Redeploy**). `vercel.json` rewrites `/admin` and `/admin/` cleanly to `/admin.html`.
   - Public: `https://saicharan.vercel.app`
   - Admin: `https://saicharan.vercel.app/admin`

### Netlify
- `public/_redirects` automatically rewrites `/admin` and `/admin/` to `/admin.html`.
- Add the same 3 environment variables under **Site settings → Environment variables**.

### GitHub Pages
- Add the same 3 values under **Repository Settings → Secrets and variables → Actions**.
- `.github/workflows/deploy.yml` injects them at build time automatically.
- Admin URL on GitHub Pages: `https://scchintha.github.io/Portfolio-proj/admin.html`.

## Editing Content

- **Live in Supabase (`/admin`)**: **Profile** (bio, links, photo & resume PDF uploads), **Projects**, **Internships**, **Hackathons**, **Certifications**, **Achievements**, **Skills**, **Messages**, and **Analytics**.
- **Static fallback & config (`src/data/profile.js`)**: **Education**, phone/WhatsApp number, and fallback defaults when Supabase is unconfigured.
- **Static Resume PDF**: replace `public/resume.pdf` (or upload a PDF directly from **`/admin → Profile`**).
- **SEO / Open Graph**: update `index.html` and `public/og-image.png`.
