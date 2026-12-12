# Jayesh Sanjay Jadhav — Developer Portfolio

Personal portfolio for **Jayesh Sanjay Jadhav**, built with React, TypeScript, Vite, Tailwind CSS, Framer Motion, and build-time static pre-rendering (`vite build --ssr` + `scripts/prerender.mjs`).

## Local Setup

```bash
npm install
npm run dev
```

To create a production build with pre-rendered HTML for all routes (`/`, `/work`, `/work/*`, `/achievements`, `/certificates`, `/about`, `/contact`, `/404.html`):

```bash
npm run build
npm run preview
```

## Editing Content

All portfolio copy, projects, education, experience, achievements, and skills live in typed data files—you do not need to edit React components to update text:

- `src/data/content.ts` — Identity, hero stats, featured projects, more projects, open source, education, experience, achievements, certificates, and grouped skills. Search for `TODO` comments to fill in `[CONFIRM]` items.
- `src/data/posts.ts` — LinkedIn post cards shown in the Achievements sliding row (`images`, `caption`, `postUrl`, `linkedEvent`).
- `src/data/tech.ts` — Technologies shown in the sliding technology strip.
- `src/data/seo.ts` — Per-route titles, 140–160 character meta descriptions, and Home JSON-LD structured data. Update `SITE_META.baseUrl` in `src/data/content.ts` plus `public/sitemap.xml` and `public/robots.txt` once your final domain is confirmed.

## Adding Photos, Certificates, Screenshots, and Resume

1. **Profile & personal photos**: Place optimized `.webp` images in `public/assets/photos/` (current portrait: `public/assets/photos/jayesh-profile.webp`). Update `IDENTITY.photo` in `src/data/content.ts`.
2. **Project screenshots**: Place `.webp` images in `public/assets/projects/<slug>/` and add `{ src, alt, width, height }` entries to the matching project in `FEATURED_PROJECTS` (`src/data/content.ts`).
3. **Certificates**: Place `.webp` images (or `.pdf` files) in `public/assets/certificates/` and set `fileSrc`, `fileType`, `width`, and `height` on the corresponding entry in `CERTIFICATES` (`src/data/content.ts`).
4. **LinkedIn post screenshots**: Place up to 8 `.webp` files per card in `public/assets/posts/`, add their filenames to `images` (first file is the cover), paste the exact `caption`, and set `postUrl` in `src/data/posts.ts`.
5. **Resume PDF**: Save your resume at `public/assets/resume.pdf` and update `IDENTITY.resumePdfUrl` in `src/data/content.ts` from `null` to `'/assets/resume.pdf'`.

## Deploying to Vercel

1. Push the repository to GitHub.
2. Import the project in Vercel (`Framework Preset: Vite`, `Build Command: npm run build`, `Output Directory: dist`).
3. `vercel.json` is configured with `cleanUrls: true` so every pre-rendered route serves real HTML directly and unknown routes return `404.html`.
