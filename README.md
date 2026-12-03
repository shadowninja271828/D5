# The Fitness Castle — Thana Rd, Tarakeswar

Mobile-first brochure site built with Next.js (App Router, static export), TypeScript, Tailwind CSS v4, Framer Motion and Lucide React.

## Edit business details

All contact numbers, timings, prices and image URLs live in **`src/config/site.ts`**.
The current values are **placeholders** — replace them before promoting the site.

## Develop

```bash
npm install
npm run dev
```

## Build & deploy (100% static)

| Target | Command | Output |
| --- | --- | --- |
| Cloudflare Pages (root) | `npm run build:cf` | `out/` |
| GitHub Pages (`/D5/`) | `npm run build:gh` | `out/` |

- **GitHub Pages:** `.github/workflows/deploy-gh-pages.yml` builds with `NEXT_PUBLIC_BASE_PATH=/D5` and deploys on every push to `main`.
- **Cloudflare Pages:** build command `npm run build:cf`, output directory `out`, or deploy manually with
  `npx wrangler pages deploy out --project-name the-fitness-castle`.
