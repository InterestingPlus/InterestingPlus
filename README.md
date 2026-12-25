# INTERESTING Plus — Next.js App Router Website

**Building Things That Are Actually Interesting.**

Official website for **INTERESTING Plus Software Studio**, converted to **Next.js 15 (App Router)** with React 19, TypeScript, Tailwind CSS v4, Framer Motion, Lenis smooth scrolling, native SEO metadata, XML sitemap, robots.txt, JSON-LD structured data, and PWA install support.

## Quick Start (Local)

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Static HTML Build (Host Anywhere)

```bash
npm run build
```

This generates pure static HTML, CSS, JS, `sitemap.xml`, `robots.txt`, and `manifest.webmanifest` files inside the **`out/`** folder. Upload the contents of `out/` directly to Netlify, Cloudflare Pages, GitHub Pages, Vercel, AWS S3, or any cPanel/Apache/Nginx static hosting.

To preview the static export locally:

```bash
npx serve out
```

## Run Checks

```bash
npm run lint   # TypeScript type-check (tsc --noEmit)
npm test       # Unit tests for JSON data helpers and form validation
```

## Project Structure

- `src/app/` — Next.js App Router pages, layouts, `manifest.ts`, `sitemap.ts`, `robots.ts`, `not-found.tsx`
- `src/components/` — Modular UI components (`'use client'` only where interactivity is needed)
- `src/data/` — Single source of truth JSON files (company, services, workSamples, clientProof, products, team, process, pricing)
- `src/utils/` — Pure TypeScript data helpers, icon map, and unit tests
- `public/` — Brand logo, PWA PNG icons, and service worker (`sw.js`)

## Editing Content

Update any text, pricing tier, service, work sample, case study, product, or team member directly inside `src/data/*.json` — all pages, metadata, and `sitemap.xml` update automatically.
