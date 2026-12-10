# The Hall Times

A bilingual personal engineering portfolio for Chairoj “Hall” Lorpaiboon. Built as a modern vintage newspaper with React, TypeScript, Vite, Tailwind CSS, React Router, Motion, and Lucide.

## Run locally

Requires Node.js 24 and npm. Dependencies are locked in `package-lock.json`.

```sh
npm ci
npm run dev
```

For the exact production output:

```sh
npm run build
npm run preview
```

Open the URL printed by Vite. All production content is static; no backend, database, authentication, or external font service is required.

## Architecture

The same React application renders in the browser and at build time. Vite produces the client assets and an SSR bundle; `scripts/prerender.ts` then writes a complete HTML document for every supported route. GitHub Pages serves those files directly. The SSR bundle is a build tool, not a production server.

Content lives separately from UI components. Markdown is validated, compiled, syntax highlighted, and sanitized at build time. English is the default. Thai uses `/th/` routes, with equivalent article slugs. Preferences are stored locally where browser storage is available; explicit deep links keep their language, while the front page restores the saved language.

```text
src/
  app/                 Routing, language context, SEO metadata
  components/          Newspaper layout, edition menu, stories, diagrams
  content/
    profile.ts         Profile, qualifications, highlights
    experience.ts      Resume records and anonymized career presentation
    technology.ts      Skill groups
    projects/*.md      Bilingual case studies and unpublished drafts
    articles/*.md      Bilingual editorial articles
    architecture/*.md  Bilingual illustrative architecture notes
    generated.json     Rebuilt by npm run content
  i18n/                English and Thai UI translations
  pages/               All nine sections and article details
  styles/              Design tokens, responsive layouts, A4 print rules
  types/               Shared content contracts
  utils/               Localized routes and deployment-aware URLs
public/
  fonts/               Local WOFF2 files and their font licenses
  images/              Color portrait and social sharing preview
  resume/              Reviewed public PDF only
scripts/               Content compilation, prerendering, export, QA
tests/                 Vitest component/unit tests and Playwright tests
.github/workflows/     Validation and GitHub Pages deployment
```

## What is implemented

- Front Page, About, Experience, Technology, Projects, Architecture, Journal, Resume, and Contact.
- Three newspaper editions: classic paper, white paper, and dark paper. The custom menu supports pointer and keyboard input.
- English and Thai layouts with local fonts. Color portraits are used in every theme.
- Career entries support several roles per employer. The public career page shows roles rather than employer names.
- Three project summaries, two editorial articles, and one illustrative architecture note, each in both languages.
- Search, categories, tags, archives, reading times, a table of contents, related stories, previous/next links, clipboard sharing, and bilingual RSS.
- SVG architecture drawing, on-demand Mermaid sequence view, and a keyboard-dismissible expanded diagram.
- Downloadable public resume and A4 print layout; navigation, actions, and footer are hidden in print.
- Route-specific HTML, titles, descriptions, canonical and language alternate links, Open Graph, social preview, Person/Article JSON-LD, sitemap, robots, and a 404 page.
- Six responsive target widths, visible focus states, skip link, semantic headings, accessible controls, and reduced-motion support.
- Multi-stage Dockerfile, Compose development service with hot reload, and Nginx production service.

## Editorial and privacy decisions

The user-excluded employment and the related projects are absent from published content and the public PDF. The original private PDF is not included in this repository. The public PDF is re-typeset from the retained profile data; it lists qualifications rather than reproducing certificate scans.

The Front Page, Experience, Projects, Architecture, and related journal entries do not identify employers. The Resume section and downloadable resume retain the other employers in the supplied career record. Do not reintroduce excluded employment or employer names into the anonymized sections.

Performance figures are explicitly sourced to the supplied resume. Project delivery dates, undocumented measurements, company architecture, private repositories, availability, and LinkedIn are not invented. Editorial publication dates refer to this portfolio edition, not project completion dates. Architecture notes are educational illustrations rather than company diagrams.

The design uses editorial type, rules, columns, and paper texture. The portrait remains in its original color at the owner's request. The PDF uses a compact print treatment with intact qualification sections.

## Edit or add content

Edit `profile.ts`, `experience.ts`, or `technology.ts` for structured information. Keep `publicExperiences` anonymized when adding a role. Missing optional personal fields remain unpublished.

Add a Markdown file for **each** language under the matching content folder. The slug must match across languages. Example frontmatter:

```yaml
---
slug: example-project
language: en
title: A verified project title
subtitle: A short description without employer names
date: '2026-12-10'
category: Business systems
tags: [Python, Integration]
status: Owner-reviewed case study
# repository: https://github.com/owner/public-project
# draft: true
---
```

Use level-two Markdown headings for automatic table-of-contents entries. JavaScript, SQL, and Python code fences receive syntax highlighting. Omit `repository` for private work. `draft: true` omits a file from public output. The existing Lumena ERP draft is deliberately unpublished pending verified information.

Run `npm run content` after changing Markdown while the dev server is running. TS/TSX content changes reload automatically. `npm run build` always recompiles Markdown and checks required metadata, translations, duplicate slugs, and public-output privacy.

The current architecture drawing is a reusable queue example. Its Mermaid source is kept in `components/Diagram.tsx`; SVG/image illustrations can also be embedded in Markdown. Add diagram assets under `public/diagrams/` and keep their links compatible with the chosen deployment base.

## Update the downloadable resume

The PDF must be rebuilt when retained resume data changes. Start a production preview on port 4173, then run:

```sh
npx playwright install chromium
npx tsx scripts/export-resume.ts
npm run build
```

The export checks the rendered resume for excluded content before writing `public/resume/Chairoj_Lorpaiboon.pdf`. Always extract and review the resulting PDF text and visually inspect every page before publishing. Do not copy the unedited original into `public/`.

## Validation

```sh
npm run lint
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:e2e
npm run format:check
```

The tests cover retained content, language pairs, search, theme and language persistence, navigation, direct routes, internal links, 404 recovery, responsive overflow, print rules, privacy, color portraits, the edition menu, and accessibility. Automated accessibility checks do not replace a full assistive-technology review.

## Docker

Development with bind-mounted source and hot reload:

```sh
docker compose up --build
# http://localhost:5173
```

Production preview:

```sh
docker compose --profile production up --build production
# http://localhost:8080
```

The production image serves only `dist/` through Nginx, including an actual HTTP 404 response for missing pages. Docker is not used by GitHub Pages hosting.

## GitHub Pages deployment

The existing remote is `https://github.com/Sin1apachai/Sin1apachai.github.io.git`. It was empty when inspected. No commit, push, or repository setting change was made as part of the initial local implementation.

After the owner authorizes publication:

1. Commit the reviewed source and public PDF, and push to `main`.
2. In repository **Settings → Pages → Build and deployment**, choose **GitHub Actions**.
3. The workflow runs install, lint, type checks, unit tests, build, and browser tests, then uploads and deploys `dist/`. Pull requests validate without deployment. Manual dispatch is also supported.
4. The intended user-site URL is `https://sin1apachai.github.io/`.

For a project site, set repository variable `BASE_PATH` to `/repository-name/`. Keep `SITE_URL` as the origin, for example `https://username.github.io` — do not repeat the base path there. For a custom domain, set `SITE_URL` to its origin, set `BASE_PATH` to `/`, and add the domain in `public/CNAME` and GitHub Pages settings.

For a local PowerShell base-path build:

```powershell
$env:BASE_PATH = '/portfolio/'
$env:DIST_DIR = 'work/base-dist'
npm run build
npm run preview -- --port 4174
```

Every known route has its own `index.html`, so direct access and refresh work without a SPA redirect workaround. Unknown paths use `404.html`.

References: [Vite static generation](https://vite.dev/guide/ssr.html), [GitHub Pages custom workflows](https://docs.github.com/en/pages/getting-started-with-github-pages/using-custom-workflows-with-github-pages).

## Verified results — 10 December 2026

| Check                                   | Observed result                                                                                                                                                                              |
| --------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ESLint and strict TypeScript            | Passed                                                                                                                                                                                       |
| Vitest unit/component tests             | 8 passed                                                                                                                                                                                     |
| Playwright browser tests                | 22 passed                                                                                                                                                                                    |
| Production static generation            | 30 HTML routes, plus 404, sitemap and two RSS feeds                                                                                                                                          |
| Viewports                               | 375, 390, 768, 1024, 1440 and 1920 pixels, English and Thai                                                                                                                                  |
| Automated accessibility                 | No axe violations in the 10 tested representative pages                                                                                                                                      |
| Internal links and direct route refresh | Passed                                                                                                                                                                                       |
| Alternate `/portfolio/` build           | Four nested/direct route checks, refresh, assets, PDF, metadata and feeds passed                                                                                                             |
| Docker production                       | Image built; five representative paths returned HTTP 200; an unknown route returned HTTP 404                                                                                                 |
| Docker Compose development              | Started successfully; source bind mount and live hot reload verified; test edit restored                                                                                                     |
| Public resume PDF                       | Three A4 pages; extracted text and all rendered pages reviewed; excluded employment absent                                                                                                   |
| Employer-free public sections           | Verified in English and Thai, including linked project and architecture details                                                                                                              |
| Portrait and edition menu               | Color verified in classic/night; keyboard selection and persistence passed                                                                                                                   |
| Thai language                           | 16 groups of wording corrections reviewed independently; no remaining findings in the revised passages; automated scan: FAIL 0. Numeric review flags were retained as verified source facts. |
| GitHub publication                      | Prepared locally; no commit, push, settings change or deployment performed                                                                                                                   |

Lighthouse measured the local production preview after the color-photo and edition-menu changes. These are local lab measurements, not measurements of a deployed GitHub Pages site.

| Mode    | Performance | Accessibility | Best Practices | SEO |
| ------- | ----------: | ------------: | -------------: | --: |
| Mobile  |         100 |           100 |            100 | 100 |
| Desktop |         100 |           100 |            100 | 100 |

Optional Lighthouse opportunities remain for unused JavaScript, image sizing, and the network dependency tree. The large Mermaid chunks load only when requested.

The delivery folder contains `hall-times-desktop.png`, `hall-times-mobile.png`, `hall-times-thai-mobile.png`, `hall-times-night.png`, `hall-times-theme-menu.png`, standalone mobile/desktop Lighthouse HTML reports, the public resume, and source/static ZIP archives.

## Remaining content and limits

- Lumena ERP remains an unpublished draft; no accomplishments or outcomes have been invented.
- LinkedIn, current availability, personal interests, and career objectives need owner-confirmed content before publication.
- Detailed project retrospectives, repository permissions, performance measurement methods, and a verified research-paper URL are not supplied.
- Mermaid is loaded only when the sequence view is requested. Its optional library chunks produce a build size warning; they are not part of the initial page download.
- The GitHub workflow is prepared but has not run on GitHub until source publication is authorized.
- See the accompanying delivery notes for measured results and screenshots from this implementation.

Font license files are included under `public/fonts/`. No license has been assigned to the owner's portfolio content or source code without their choice.
