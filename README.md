# Muhammad Umer Aziz — Portfolio

Portfolio website for Muhammad Umer Aziz (@zestymec), built with Next.js, TypeScript, and Tailwind CSS. It presents work experience, project case studies, services, technical notes, a Python practice portfolio, and contact options.

## Run locally

```bash
npm ci
npm run dev
```

Open `http://localhost:3000`.

## Checks

```bash
npm run typecheck
npm run lint
npm run build
```

The production build runs `scripts/content-lint.mjs` against source data and generated HTML. To run that check separately after building, use `npm run content:lint`.

To check internal links, start the production server in one terminal:

```bash
npm run start
```

Then run the link checker in a second terminal:

```bash
npm run check:links -- http://127.0.0.1:3000
```

GitHub Actions runs type-checking, lint, build, content lint, internal-link checks, and Lighthouse CI on the home, projects, résumé, and contact routes. Lighthouse reports are saved locally in `.lighthouseci/`; score and LCP/CLS thresholds currently warn so the mobile baseline can be improved without blocking unrelated checks.

## Project structure

- `src/app/` — App Router pages, metadata, sitemap, robots, RSS, and text endpoints.
- `src/components/` — Shared layout, page sections, forms, and UI.
- `src/data/` — Profile, project, service, skill, education, and article content.
- `src/lib/` — Metadata, structured data, image, form, and utility helpers.
- `public/` — Static assets, including the PDF résumé.
- `scripts/` — Build-time content validation and internal-link checking.

## Deployment

Netlify uses the build command in `netlify.toml`. Update content in `src/data/` and keep dates and public claims limited to information that can be verified.
