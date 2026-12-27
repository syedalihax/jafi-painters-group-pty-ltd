# Jafi Painters Group

Next.js website for Jafi Painters Group PTY LTD, covering residential and commercial painting services.

## Run locally

Requirements: Node.js 20.9 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production

```bash
npm run lint
npm run build
npm start
```

Set `NEXT_PUBLIC_SITE_URL` to the canonical HTTPS origin when using a custom domain. The default is `https://www.jafipainters.com.au`.

## Main pages

- `/` - Home
- `/services` - Painting services
- `/projects` - Project portfolio and before/after comparisons
- `/projects/[slug]` - One statically generated detail page for each project record
- `/about` - Company and work process
- `/faqs` - Frequently asked questions
- `/contact` - Quote request

Crawler and sharing endpoints include `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest`, and `/llms.txt`.

## Image organization

Website images are served from `public/images` and grouped by purpose:

- `hero/` - Homepage hero
- `company/` - Company and craft imagery
- `services/` - Service cards
- `projects/<project-slug>/` - Each project's named before/after image pair

The project gallery content and route slugs are sourced from `src/data/projectPortfolio.json`. Verify project claims and image usage rights with the business owner before publishing portfolio changes.

AI Studio design references are kept under `src/assets/references/aistudio`.
