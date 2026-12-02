# Shear Flow Stabilized Solutions, LLC

Static Astro website. Requires Node.js 22 recommended (Astro 5 compatible) and npm.

```sh
npm install
npm run dev
```
Open http://localhost:4321.

## Edit content
- `src/pages/`: six pages, each independently editable.
- `src/content/site.ts`: business email, links, company name and navigation.
- `src/layouts/Base.astro`: shared header, footer, metadata and CSS.
- `src/components/Mark.astro` and `public/favicon.svg`: temporary decorative brand mark; replace with official logo.

## Build and deploy
```sh
npm run build
npm run preview
```
Cloudflare Pages: connect your Git repository, select Astro, use `npm run build` and output directory `dist`. Set Node version 22 if needed. No server or database is required.

Before publishing: add business email, verify all claims and links, replace temporary branding, add domain and social preview metadata, and review research claims and publication status. Contact uses mailto only after an email is configured; no form backend is included. The graphic is decorative, not a quantitative plot.
