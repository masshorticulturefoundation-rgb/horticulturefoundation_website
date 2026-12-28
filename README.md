# Mass Horticulture Foundation Website

Production frontend website for **Mass Horticulture Foundation**, built with React, TypeScript, Vite, Tailwind CSS, Motion, React Router, Lucide React, and Cloudinary.

## Architecture Overview

- **Frontend-Only & Data-Driven**: No backend, database, or CMS. All organization text, navigation, contact details, projects, and community groups are stored in `src/data/` and `src/config/`.
- **Dynamic Cloudinary Gallery**: Uses Cloudinary's public tag-based resource list endpoint (`https://res.cloudinary.com/<cloud_name>/image/list/<tag>.json`) without exposing any API secrets.

## Local Development

1. Copy `.env.example` to `.env`:
   ```env
   VITE_CLOUDINARY_CLOUD_NAME=your_cloud_name
   VITE_SITE_URL=https://masshorticulture.org
   ```
   *(Never add `CLOUDINARY_API_SECRET` or Admin API keys to `.env`.)*
2. Install dependencies and start dev server:
   ```bash
   npm install
   npm run dev
   ```

## Scripts

- `npm run dev` — Start Vite development server
- `npm run typecheck` — Run strict TypeScript checks (`tsc --noEmit`)
- `npm run lint` — Run ESLint (`strictTypeChecked`)
- `npm run test` — Run Vitest unit & component tests
- `npm run build` — Build production bundle to `dist/`
- `npm run preview` — Preview production build locally

## Cloudinary Dynamic Gallery Setup

1. In **Cloudinary Console → Settings → Security → Restricted media types**, uncheck **Resource list** and click **Save**.
2. Upload gallery images and apply one of the following tags:
   - `mhf_gallery` — General Activities
   - `mhf_shg` — SHG
   - `mhf_jlg` — JLG
   - `mhf_farmers_club` — Farmers Club
   - `mhf_women_horti_club` — Women Horti Club
3. *(Optional)* Add `caption` and `alt` in Cloudinary Contextual Metadata.
4. **Cache window**: Cloudinary caches `<tag>.json` at its CDN for up to **1 hour** (and the app caches in memory for 5 minutes).

## Updating Content

- **Organization / Focus Areas**: `src/data/site/organization.ts`
- **Contact Details**: `src/data/site/contact.ts`
- **About Content**: `src/data/about/about-content.ts`
- **Projects**: `src/data/projects/projects.ts` (each published entry generates a card and `/projects/:slug` detail page)
- **Groups**: `src/data/groups/groups.ts`
- **Static Images**: `src/config/images.ts`

## Deployment

- **Vercel**: Uses `vercel.json` for SPA route rewrites. Set `VITE_CLOUDINARY_CLOUD_NAME` and `VITE_SITE_URL` in Project Environment Variables.
- **Netlify**: Uses `public/_redirects` for SPA route rewrites. Build command: `npm run build`, Publish directory: `dist`.
