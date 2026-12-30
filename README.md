# johntheprime.github.io

Personal website and portfolio of **John (`johntheprime`)** — a software engineer building local-first apps, browser tools, and developer utilities.

Live site: **https://johntheprime.github.io/**

## What is here

- A curated showcase of original open-source projects.
- Privacy-friendly browser tools that run entirely on the device:
  - QR code generator with SVG and PNG export.
  - Password generator backed by `crypto.getRandomValues`.
  - Image compressor and converter with crop and text overlay.
- Direct download cards for the latest GitHub Release of each app, extension, and build artifact.
- Interactive project UX prototypes embedded directly on project detail pages, starting with Pocket Gallery.
- The full site in seven languages, with pre-rendered HTML, per-locale metadata, hreflang, structured data, and one localized sitemap.

## Stack

- React 19 and React Router 7
- Vite 7 (`rolldown-vite`)
- Plain CSS with custom properties and light/dark themes
- Build-time pre-rendering with `renderToString` and `StaticRouter`
- A small in-repo i18n layer (locale registry, dictionaries, React context)
- Vitest for unit tests
- GitHub Pages for hosting

## Languages

English is the default and is served without a prefix. Every other locale is
served from `/<locale>/`:

| Locale | URL prefix |
|---|---|
| English | — |
| 简体中文 (Simplified Chinese) | `/zh-Hans/` |
| 繁體中文 (Traditional Chinese) | `/zh-Hant/` |
| Français (French) | `/fr/` |
| Italiano (Italian) | `/it/` |
| Deutsch (German) | `/de/` |
| Español (Spanish) | `/es/` |

That is 15 pages × 7 locales = 105 pre-rendered routes. All copy lives in
`src/i18n/content/<locale>.js`; structural data stays in `src/data/`. A parity
test fails the build if any locale drifts from the English structure.

## Routes

Every base path below also exists under each locale prefix (for example
`/fr/projects/` and `/de/tools/qr-generator/`).

| Path | Page |
|---|---|
| `/` | Home |
| `/projects/` | Project index |
| `/projects/<slug>/` | Project detail |
| `/tools/` | Browser tools index |
| `/tools/qr-generator/` | QR code generator |
| `/tools/password-generator/` | Password generator |
| `/tools/image-compressor/` | Image compressor, converter, cropper |
| `/downloads/` | Downloads |
| `/about/` | About |
| `/404.html` | Not found |

## Commands

```bash
npm install            # Install dependencies
npm run dev            # Start the Vite dev server
npm run lint           # Run ESLint
npm run test           # Run Vitest
npm run build          # Build the client, SSR bundle, and all routes
npm run check:dist     # Verify prerendered HTML, sitemap, 404, and assets
npm run preview        # Preview the production build
npm run sync:releases  # Refresh GitHub Release metadata
npm run sync:stars     # Refresh the recent GitHub stars snapshot
npm run sync:prototypes  # Refresh project UX prototype snapshots
```

Requirements: Node.js 20.19+ (Node 22 recommended) and npm.

## Build pipeline

`npm run build` runs three steps:

1. `vite build` builds the client bundle and copies `public/` into `dist/`.
2. `vite build --ssr src/entry-server.jsx` builds the server render entry into `dist-ssr/`.
3. `scripts/prerender.mjs` renders every route in every locale into nested `index.html` files, injects localized metadata, hreflang, and JSON-LD, and writes `sitemap.xml` (with `xhtml:link` alternates) and `404.html`.

Search engines receive complete HTML with the correct `html lang`, canonical URL, and language alternates. The client hydrates that markup and adds interactivity.

## Release data

`src/data/releases.json` is generated from the GitHub Releases API:

```bash
npm run sync:releases
```

- The script queries `/releases?per_page=10` for every entry in `src/data/downloads.js`.
- It prefers the newest stable release and falls back to the newest pre-release.
- Downloads are listed in `src/data/downloads.js`, independent of the project catalogue.
- If the API fails, the committed JSON is kept and the build continues.
- The browser never calls the GitHub API.

CI runs the sync before building, so deployed download links stay current.

## Starred repositories

The Projects page ends with a “Recently starred” section that reflects what John
is focused on right now. `src/data/starred.json` is generated from the GitHub
starred-repositories API:

```bash
npm run sync:stars
```

- The script reads `/users/johntheprime/starred?sort=created&direction=desc`.
- Forks, archived repositories, and this website are excluded.
- Entries keep their `starredAt` timestamp and are sorted newest first.
- The snapshot is limited to nine repositories.
- If the API fails, the committed snapshot is kept and the build continues.
- The browser never calls the GitHub API.

A daily workflow (`.github/workflows/sync-stars.yml`) refreshes the snapshot,
commits `src/data/starred.json` to `main`, and dispatches the deploy when the
snapshot changed. The deploy workflow also runs the sync before building.

## Project prototypes

Some projects keep a self-contained UX prototype at `docs/ux-prototype.html` in
their public GitHub repository. Pocket Gallery is the first such project.

```bash
npm run sync:prototypes
```

- `src/data/projects.js` declares the optional `prototype` path for each project.
- The script fetches the file from the public GitHub repository and writes
  `public/prototypes/<slug>/index.html`.
- If the file is missing or removed upstream, or the fetch fails, the existing
  snapshot is kept.
- Synced prototypes are marked `noindex,follow`; project detail pages offer a
  sandboxed inline demo and a full-screen link.
- The daily snapshot workflow and the deploy workflow refresh prototypes alongside
  the starred-repositories snapshot and release metadata.

## Content policy

- Only original repositories owned by `johntheprime` are listed. Forks are excluded.
- Do not use GitHub's public repository count on the site; it includes forks.
- Project copy is written for the site; READMEs are not pasted wholesale.

## Documentation

- [`AGENTS.md`](AGENTS.md) — repository rules, workflows, and quality gates
- [`docs/architecture.md`](docs/architecture.md) — architecture and improvement plan
- [`docs/features/website-redesign-and-seo.md`](docs/features/website-redesign-and-seo.md) — redesign and SEO specification
- [`docs/features/multilingual-site.md`](docs/features/multilingual-site.md) — locales, dictionaries, parity rule, and localized SEO
- [`docs/features/starred-repositories.md`](docs/features/starred-repositories.md) — recent stars snapshot, refresh workflow, and card design

## Deployment

Push to `main`. GitHub Actions runs lint, tests, release, star, and prototype sync, build, and the dist check, then publishes `dist/` to the `gh-pages` branch. `public/.nojekyll` keeps GitHub Pages from running Jekyll.
