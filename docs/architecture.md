# Architecture

- **Status:** Implemented, including multilingual routing. Remaining P1 work is tracked in §8.3.
- **Last updated:** 2026-12-31
- **Audience:** Maintainers and AI agents
- **Related:** [Feature spec](features/website-redesign-and-seo.md) · [Multilingual site](features/multilingual-site.md) · [AGENTS.md](../AGENTS.md)

## 1. Purpose

This document explains:

- How `johntheprime.github.io` works today.
- How it will work after the redesign.
- Why the target design was chosen.
- What should be improved in the repository, in priority order.

It is based on a direct review of the current source tree, dependencies, build configuration, and deployment workflow.

## 2. Context and constraints

- **Hosting:** GitHub Pages, static files only. No server runtime.
- **Deployment branch:** `gh-pages`.
- **Source stack:** React 19 + Vite 7 + React Router 7.
- **Audience:** recruiters, developers, and users of the published tools.
- **Search engines:** Google, Bing, and other crawlers must be able to read page content and links without executing JavaScript.
- **Privacy:** all tools must run locally in the browser. No uploads, accounts, or backend.
- **Content policy:** only original repositories created by `johntheprime` may be showcased. Forks are excluded.
- **Maintenance:** free to host, small dependency surface, simple to update.
- **Process:** one commit per feature and a repository-organization review for every feature.

## 3. Current architecture (as-is)

### 3.1 Stack

| Layer | Current choice |
|---|---|
| UI | React 19.1.1 |
| Routing | `react-router-dom` 7.9.4 with `HashRouter` |
| Build | Vite 7 via `rolldown-vite` 7.1.14 |
| Markdown | `react-markdown` 10.1.0 |
| Styling | Plain CSS |
| Linting | ESLint 9 with React Hooks and React Refresh plugins |
| Tests | None |
| Hosting | GitHub Pages |
| Deployment | GitHub Actions + `peaceiris/actions-gh-pages` |

### 3.2 Runtime flow

```mermaid
flowchart LR
  U[User or crawler] --> GH[GitHub Pages]
  GH --> HTML[index.html]
  HTML --> JS[React bundle]
  JS --> HR[HashRouter]
  HR --> P[Home / Blogs / Tools / About]
  P --> MD[Markdown imports for blog posts]
```

The server returns the same `index.html` for every path. Routing happens entirely in the browser after JavaScript loads.

### 3.3 Current route map

| URL | Page |
|---|---|
| `/#/` | Home |
| `/#/blogs` | Blog list |
| `/#/blogs#<date>` | Blog post |
| `/#/tools` | Tools placeholder |
| `/#/about` | About |

### 3.4 Current source layout

```text
src/
  App.jsx
  main.jsx
  index.css
  components/
    Header.jsx
    Footer.jsx
    Hero.jsx
    Highlights.jsx
  pages/
    Home.jsx
    About.jsx
    Blogs.jsx
    Blogs.css
    Tools.jsx
  blogs/
    2025-10-24-First-Thoughts.md
    2025-10-25-Deep-Learning-Links.md
    2025-10-27-Markdown-Resume.md
```

### 3.5 Current build and release

```mermaid
flowchart LR
  Main[Push to main] --> Actions[GitHub Actions]
  Actions --> CI[npm ci]
  CI --> Build[npm run build]
  Build --> Dist[dist/]
  Dist --> GH[peaceiris/actions-gh-pages]
  GH --> Pages[gh-pages branch]
  Pages --> Live[GitHub Pages]
```

The workflow currently runs only `npm ci` and `npm run build`. It does not run linting, tests, prerender checks, or link checks.

### 3.6 Current observations

Strengths:

- Small, understandable codebase.
- Modern React, React Router, and Vite versions.
- ESLint is configured.
- `.gitignore` already excludes `dist`, `dist-ssr`, `node_modules`, and `.DS_Store`.
- No build artifacts, secrets, or editor files are tracked.
- Deployment works.

Problems:

- `src/App.jsx:1` uses `HashRouter`. Hash URLs are poorly crawled and share the same document path.
- `index.html:6` has only a generic title. There is no description, canonical, robots meta, Open Graph, Twitter card, structured data, favicon, or theme color.
- Every route returns an empty `<div id="root"></div>` until JavaScript runs.
- There is no `robots.txt`, `sitemap.xml`, `.nojekyll`, or meaningful 404 page.
- `src/pages/About.jsx:33` calls `useState` inside a `.map()` callback. That violates the Rules of Hooks and is fragile.
- `src/index.css` duplicates `.card` and `nav a.active` rule blocks.
- `src/pages/Blogs.jsx:38` parses posts with `window.location.hash.split("#")[2]`, which is brittle.
- `src/pages/Tools.jsx` is only a “coming soon” placeholder.
- The blog stack and `react-markdown` are no longer needed at this stage.
- `.github/workflows/deploy.yml:18` uses Node 20 without an `engines` field or version file in the repo.
- The workflow does not lint or test before deploying.
- `README.md` is a Vite creation log and GitHub profile template, not project documentation.
- `package.json` lacks `description`, `homepage`, `repository`, `license`, and `engines`.
- There are no tests for routing, SEO output, or tools.
- There is no error boundary, 404 route, scroll restoration, or mobile navigation.
- GitHub's public repository count includes forks, so it must not be used as site copy.

## 4. Target architecture (to-be)

### 4.1 Principles

- **Static-first:** every indexable page is available as complete HTML.
- **No backend:** all interactions run in the browser.
- **Data-driven content:** projects, tools, and releases come from structural data files; translatable copy comes from locale dictionaries.
- **Multilingual by route:** English is unprefixed; every other locale is served from `/<locale>/...`.
- **Privacy by default:** no tracking, uploads, or runtime GitHub API calls.
- **Original-only showcase:** forks are excluded by policy and validation.
- **One feature per commit:** history stays reviewable and bisectable.
- **Continuous refactoring:** every feature includes an organization review and leaves the repository better structured. Refactors are proportional, tested, and committed with the feature unless they are large and independent.
- **Accessible and fast:** semantic HTML, minimal JavaScript, strong Core Web Vitals.

### 4.2 Target stack

| Layer | Target choice |
|---|---|
| UI | React 19 |
| Routing | React Router 7 with `BrowserRouter` |
| Rendering | Build-time pre-render using `renderToString` and `StaticRouter` |
| Build | Vite 7 |
| QR generation | `qrcode.react` |
| Password generation | Web Crypto API |
| Image processing | Canvas 2D + `canvas.toBlob` in the browser |
| Styling | Plain CSS with custom properties |
| Content | Structural data in `src/data/*.js`; copy in `src/i18n/content/*.js` |
| Internationalization | Locale registry + React context, no external library |
| Tests | Vitest for pure logic, locale parity, release selection, and SEO metadata |
| Hosting | GitHub Pages |
| Deployment | GitHub Actions |

### 4.3 Target route map

English is the default locale and is served without a prefix. Every other
locale is served from `/<locale>/...`: `zh-Hans`, `zh-Hant`, `fr`, `it`, `de`,
`es`.

| English URL | Localized URL | Page |
|---|---|---|
| `/` | `/<locale>/` | Home |
| `/projects/` | `/<locale>/projects/` | Projects index |
| `/projects/<slug>/` | `/<locale>/projects/<slug>/` | Project detail |
| `/tools/` | `/<locale>/tools/` | Browser tools index |
| `/tools/qr-generator/` | `/<locale>/tools/qr-generator/` | QR generator |
| `/tools/password-generator/` | `/<locale>/tools/password-generator/` | Password generator |
| `/tools/image-compressor/` | `/<locale>/tools/image-compressor/` | Image compressor |
| `/downloads/` | `/<locale>/downloads/` | Downloads |
| `/about/` | `/<locale>/about/` | About |
| `/404.html` | — | Not found |

That is 5 fixed routes per locale plus one route per project and one per tool, multiplied by 7 locales (119 indexable routes for the current data). Unknown prefixed paths
fall through to a localized not-found page. Legacy hash URLs redirect to the
clean equivalents.

### 4.4 Runtime flow

```mermaid
flowchart LR
  Req[Request] --> Pages[GitHub Pages static HTML]
  Pages --> CSS[CSS + JS assets]
  CSS --> Hydrate[React hydration]
  Hydrate --> Nav[Client-side navigation]
  Pages --> Crawler[Search crawler sees full HTML]
```

The first response already contains the page’s primary content, metadata, and links. JavaScript only adds interactivity.

### 4.5 Build flow

```mermaid
flowchart TD
  Src[Source + data] --> Vite[Vite client build]
  Vite --> Pre[Prerender script]
  Pre --> HTML[Nested index.html per route]
  Pre --> Sitemap[sitemap.xml]
  Pre --> NotFound[404.html]
  HTML --> Dist[dist/]
  Sitemap --> Dist
  NotFound --> Dist
  Dist --> Actions[GitHub Actions]
  Actions --> GH[gh-pages]
  GH --> Live[GitHub Pages]
```

### 4.6 Data layer

```text
src/data/site.js        Site identity, structural navigation, skills
src/data/projects.js    Curated original projects and structural metadata
src/data/tools.js       Tool catalog and structural metadata
src/data/downloads.js   Distributable catalogue (repo, kind, section, project link)
src/data/releases.json  Generated GitHub Release metadata
src/data/starred.json   Generated snapshot of recently starred repositories
public/prototypes/      Generated snapshots of project UX prototypes
```

Structural data holds slugs, paths, categories, statuses, stacks, languages,
licenses, and dates. It never holds translated prose.

Translatable copy lives in `src/i18n/content/<locale>.js`, one file per locale,
keyed by slug or structural key (`projects.<slug>`, `tools.<slug>`,
`ui.categories`, `ui.statuses`).

Rules:

- Projects must be original (`fork: false`).
- Descriptions are written for the site; do not paste entire READMEs.
- Release data is generated, committed, and read at build time.
- Downloads are listed in `src/data/downloads.js`; project records carry no release fields.
- Starred data is generated, committed, and read at build time.
- No runtime GitHub API calls.
- Starred repositories exclude forks, archived repos, and this website.
- A structural change (new project, tool, category, or status) must be reflected in every locale dictionary in the same commit.

### 4.7 SEO layer

```text
src/i18n/locales.js        Locale registry, path helpers, hreflang alternates
src/lib/seo.js             Localized route metadata, canonicals, alternates
src/lib/structured-data.js Locale-aware JSON-LD builders
scripts/prerender.mjs      Localized head injection, nested HTML, sitemap, 404
scripts/check-dist.mjs     Validates 105 pages, hreflang, canonical, assets
```

Every route, in every locale, gets:

- Unique title and description.
- Canonical URL with trailing slash.
- Correct `html lang` and `og:locale`.
- hreflang alternates for every locale plus `x-default` (English).
- Robots meta.
- Open Graph and Twitter tags.
- JSON-LD.
- Full primary content in HTML.
- A sitemap entry with `xhtml:link` locale alternates.
- Internal links that stay inside the active locale.

#### 4.7.1 Locale runtime

```mermaid
flowchart LR
  URL[URL pathname] --> Detect[getLocaleFromPath]
  Detect --> Provider[LocaleProvider]
  Provider --> Content[getContent locale]
  Provider --> Path[path helper]
  Content --> UI[Localized pages and components]
  Path --> Links[Localized internal links]
```

- `getLocaleFromPath` maps the first path segment to a locale; unknown prefixes fall back to English.
- `LocaleProvider` exposes `locale`, `content`, `path()`, and `switchPath()` through `useLocale()`.
- `path()` localizes an unprefixed path; `switchPath()` maps the current page to another locale.
- `formatDate` uses `Intl.DateTimeFormat` with the locale's `intl` identifier.
- Generated messages (QR validation, password errors, strength labels) use stable codes/keys that components translate.
- `src/i18n/i18n.test.js` enforces structural parity between every dictionary and English.

### 4.8 Tools layer

```mermaid
flowchart LR
  Input[User input] --> State[React state]
  State --> Local[Local library or Web Crypto]
  Local --> Preview[Preview / download]
  Local -. no network .-> Nothing[No server]
```

- QR code generation uses a local library and never uploads input.
- Password generation uses `crypto.getRandomValues`.
- Image compression, conversion, crop, and text overlay use browser decoding, an off-screen canvas, and `canvas.toBlob`; files never leave the tab.
- Tool pages share `ToolShell`; the image tool keeps pure crop/geometry logic in `src/lib/image.js`.
- Tools initialize browser-dependent state in effects to avoid hydration mismatches.

### 4.9 Release data flow

```mermaid
flowchart LR
  API[GitHub Releases API] --> Sync[scripts/sync-releases.mjs]
  Sync --> JSON[src/data/releases.json]
  JSON --> Build[Vite + prerender]
  Build --> Cards[Static download cards]
```

- Prefer the newest stable release.
- Fall back to the newest pre-release and label it.
- Never use `/releases/latest` alone because it excludes pre-releases.
- Keep the committed JSON as a fallback if the API fails.

Downloads are independent of the project catalogue:

- `src/data/downloads.js` is the authoritative list of distributables: `slug`, `repo`, `kind`, `section`, and an optional `projectSlug` link back to a project page.
- `src/data/releases.json` supplies only release metadata (tag, date, assets), keyed by repository.
- `src/data/projects.js` carries no release fields; project detail pages look up a download by `projectSlug` when one exists.
- `/downloads/` renders one `ReleaseCard` per download entry, grouped by `section`. A project or tool can be added without creating a download, and a download can exist without a project page.

### 4.10 Starred repositories flow

```mermaid
flowchart LR
  API[GitHub Starred API] --> Sync[scripts/sync-stars.mjs]
  Sync --> JSON[src/data/starred.json]
  JSON --> Build[Vite + prerender]
  Build --> Cards[Static starred cards]
```

- Read the starred list newest first, so the section reflects current focus.
- Exclude forks, archived repositories, and `johntheprime/johntheprime.github.io`.
- Keep nine entries; render them on the Projects page as external links.
- Keep the committed snapshot if the API fails.
- A scheduled workflow refreshes the snapshot, commits it, and dispatches the deploy when it changed.

### 4.11 Project UX prototype flow

```mermaid
flowchart LR
  Repo[Public project repo docs/ux-prototype.html] --> Sync[scripts/sync-prototypes.mjs]
  Sync --> Snapshot[public/prototypes/slug/index.html noindex]
  Snapshot --> Build[Vite + prerender]
  Build --> Demo[ProjectDetail + PrototypeDemo iframe]
```

- `src/data/projects.js` declares an optional `prototype` path relative to each project's public GitHub repository.
- `scripts/sync-prototypes.mjs` fetches the file from the public repository, injects `noindex,follow`, and keeps the existing snapshot if the file is missing, removed upstream, or the request fails.
- The daily snapshot workflow and deploy workflow run `npm run sync:prototypes`; changed snapshots are committed separately from stars.
- `PrototypeDemo` lazy-loads the synced HTML in a sandboxed iframe when the user launches it and links to the standalone full-screen copy.
- Synced prototypes are validated in `scripts/check-dist.mjs`.

### 4.12 Target directory layout

```text
src/
  data/
    site.js
    projects.js
    tools.js
    downloads.js
    releases.json
    starred.json
  i18n/
    locales.js
    index.js
    locale-context.js
    LocaleProvider.jsx
    i18n.test.js
    content/
      en.js
      zh-Hans.js
      zh-Hant.js
      fr.js
      it.js
      de.js
      es.js
  lib/
    seo.js
    structured-data.js
    password.js
    qr.js
    image.js
    format.js
    download.js
    release-assets.js
    releases.js
    starred.js
    prototypes.js
  components/
    Header.jsx
    Footer.jsx
    ProjectCard.jsx
    PrototypeDemo.jsx
    StarredCard.jsx
    ToolCard.jsx
    ToolShell.jsx
    CropBox.jsx
    ReleaseCard.jsx
    ScrollToTop.jsx
  pages/
    Home.jsx
    Projects.jsx
    ProjectDetail.jsx
    Downloads.jsx
    About.jsx
    NotFound.jsx
    tools/
      Tools.jsx
      QRGenerator.jsx
      PasswordGenerator.jsx
      ImageCompressor.jsx
  styles/
    tokens.css
    base.css
    layout.css
    components.css
    pages.css
  entry-server.jsx
  main.jsx
  App.jsx
scripts/
  prerender.mjs
  check-dist.mjs
  sync-releases.mjs
  sync-stars.mjs
  sync-prototypes.mjs
public/
  robots.txt
  favicon.svg
  manifest.webmanifest
  .nojekyll
  prototypes/
docs/
  architecture.md
  features/
    website-redesign-and-seo.md
    multilingual-site.md
    starred-repositories.md
  archive/
    blogs/
AGENTS.md
```

### 4.13 Implementation status

Implemented:

- Clean `BrowserRouter` routes with pre-rendered HTML for every page.
- Multilingual routing: `en` (unprefixed) plus `zh-Hans`, `zh-Hant`, `fr`, `it`, `de`, and `es` under `/<locale>/`.
- Locale dictionaries with parity enforcement in `src/i18n/i18n.test.js`.
- Localized navigation, language switcher, dates, validation messages, and strength labels.
- Per-locale title, description, canonical, `html lang`, `og:locale`, hreflang alternates, and JSON-LD.
- Localized `sitemap.xml` with `xhtml:link` alternates and `x-default`.
- Project showcase and seven original project detail pages.
- Tools hub, QR generator, password generator, and image compressor (convert, crop, text overlay).
- Build-time release sync and download cards.
- Build-time starred-repository snapshot rendered on the Projects page.
- Interactive Pocket Gallery UX prototype synced from its public repository and embedded on the project page.
- Real `404.html` with `noindex`.
- Hydration of pre-rendered markup and legacy hash redirects.
- Vitest coverage for password generation, QR validation, image geometry/validation, locale parity, release selection, download catalogue integrity, starred selection, and SEO metadata.
- A `check:dist` smoke check for all 105 pages, hreflang, canonical, sitemap, 404, and static assets.
- Deploy workflow that runs lint, tests, release and star sync, build, and the dist check.
- A pull-request CI workflow with the same verification gates.
- README, `package.json` metadata, and a pinned Node version.
- Lighthouse verification: 100 performance, accessibility, and SEO on sampled routes.

Still open:

- Dependabot and optional formatting.

## 5. Key decisions

| Decision | Alternative | Rationale | Consequence |
|---|---|---|---|
| Keep React + Vite and add pre-rendering | Rewrite with Astro or another SSG | Preserves the existing stack and workflow; smaller migration | Custom prerender script must be maintained |
| `BrowserRouter` + static files | Keep `HashRouter` | Clean, crawlable URLs | Every route needs a generated HTML file |
| Build-time release metadata | Runtime GitHub API | Reliable, fast, SEO-friendly, avoids rate limits | Run sync after each release |
| Curated project data | Auto-list all GitHub repos | Quality control and original-only policy | Manual updates |
| Plain CSS with custom properties | Tailwind or CSS-in-JS | Small scope, no extra dependency | More discipline needed to avoid duplication |
| GitHub Pages | Vercel, Netlify, Cloudflare Pages | Free, already configured | Limited control over headers and redirects |
| One commit per feature | Free-form history | Reviewable, bisectable history | Requires feature branches and squash merges |
| Multilingual routes with a locale prefix | Full translation at runtime / separate domains | One deploy, clear canonicals, crawlable localized URLs | 7× the pages to pre-render and validate |
| Structural data + locale dictionaries | Fully translated data files | One source of truth for structure; copy stays editable per locale | Parity test required; translators edit one file per locale |
| Native endonyms in the switcher | Labels translated into the current UI language | People recognise their own language at a glance | Labels are static strings in the registry |

## 6. Security and privacy

- No backend, database, authentication, or user accounts.
- Password generation uses `crypto.getRandomValues`, never `Math.random`.
- Generated passwords are never stored, logged, or transmitted.
- QR input never leaves the browser.
- No analytics or third-party scripts by default.
- JSON-LD is escaped before injection.
- User content is not rendered with `dangerouslySetInnerHTML`.
- Project prototypes are static, noindexed HTML served from the same origin; the project page embeds them in a sandboxed iframe without `allow-same-origin`.
- External links use `rel="noopener noreferrer"`.
- GitHub Pages cannot set custom response headers. If stronger CSP or security headers are required, use a custom domain behind Cloudflare or another proxy.

## 7. Performance and accessibility

Performance:

- Pre-rendered HTML improves first contentful paint and crawlability.
- Remove `react-markdown` with the blog.
- Keep dependencies minimal.
- Self-host fonts or use system fonts; avoid blocking third-party requests.
- Use hashed, immutable assets from Vite.
- Add responsive images only when real screenshots are introduced.
- Target Lighthouse Performance 90+ on mobile.

Accessibility:

- One `h1` per page.
- Semantic landmarks: `header`, `nav`, `main`, `section`, `article`, `footer`.
- Skip link.
- Visible focus states.
- Keyboard-operable navigation and tools.
- WCAG 2.2 AA contrast.
- `prefers-reduced-motion` support.
- `aria-live` feedback for copy and generation actions.
- Labels and helper text for all inputs.

Mobile:

- Mobile support is required out of the box for every page, tool, and component.
- Layouts are verified at 320px and 375px widths with no horizontal overflow; multi-column grids collapse to one column.
- Tool controls use pointer events with `touch-action: none` for drag interactions and keep touch targets usable.
- Section titles, labels, and helper text must not overlap the controls below them.
- No feature may require hover or desktop-only input to complete its primary task.

Localized typography:

- Chinese: `word-break: keep-all` and `line-break: strict` keep words such as 尊重 together and stop closing punctuation from starting a line.
- French: non-breaking spaces before high punctuation and inside guillemets.
- German: optional hyphenation of long compounds in running text.
- Layouts are checked in each locale, because line lengths and word boundaries differ from English.

## 8. Repository review and improvement plan

### 8.1 Positive findings

- The repository is small and easy to reason about.
- Dependencies are modern.
- Deployment already works.
- `.gitignore` is sensible.
- No secrets or build output are tracked.
- The code is plain React and CSS, so pre-rendering is feasible without a rewrite.

### 8.2 P0 — before or during the redesign

| Finding | Evidence | Recommendation |
|---|---|---|
| Hash routing blocks crawlers | `src/App.jsx:1` | Switch to `BrowserRouter` and pre-render every route |
| One generic document for all pages | `index.html:6` | Add per-route title, description, canonical, OG, Twitter, JSON-LD |
| No crawl files | No `robots.txt`, `sitemap.xml`, `404.html`, `.nojekyll` | Generate them during the build |
| Invalid hook usage | `src/pages/About.jsx:33` | Extract a `SkillCard` component and call `useState` at component level |
| Blog stack is unused at this stage | `src/pages/Blogs.jsx`, `src/blogs/`, `react-markdown` | Hide the blog route and archive its source files |
| Tools are a placeholder | `src/pages/Tools.jsx` | Implement QR and password generators |
| No release downloads | No release data layer | Add `sync-releases.mjs`, `releases.json`, and download cards |
| Forked repositories could leak into the showcase | No data validation | Enforce `fork: false` and original-owner checks |
| No CI validation | `.github/workflows/deploy.yml` | Run lint, test, build, and prerender assertions before deploy |

### 8.3 P1 — next

| Finding | Evidence | Recommendation |
|---|---|---|
| No tests | No test setup | Add Vitest + Testing Library for tools, SEO helpers, and release selection |
| Deploy has no quality gate | Workflow runs only `npm ci` and `npm run build` | Add a separate CI workflow for pull requests |
| README is a creation log | `README.md` | Rewrite as project documentation with architecture links |
| Node version is implicit | Workflow uses Node 20; no `engines` or `.nvmrc` | Pin Node 20.19+/22.12+ and document it |
| Duplicate CSS | `src/index.css:37-40`, `60-66`, `76-79`, `81-92` | Split into tokens, base, components, and pages; remove duplicates |
| No error or not-found handling | No 404 route or error boundary | Add `NotFound` and an error boundary |
| No scroll restoration | Client-side navigation keeps scroll position | Add `ScrollToTop` |
| Desktop-only navigation assumptions | `Header.jsx` | Add accessible mobile navigation |
| No favicon or social image | `public/` is empty | Add favicon, theme color, manifest, and optional OG image |
| Manual release metadata | No sync script | Add scheduled/manual release sync and document it |
| No dependency automation | No Dependabot config | Enable Dependabot for npm and Actions |
| No formatting standard | ESLint only | Add Prettier and a format check |
| No branch protection | Deploy runs directly on `main` | Require CI and use squash merges to enforce one commit per feature |

### 8.4 P2 — later

| Finding | Recommendation |
|---|---|
| JavaScript-only codebase | Migrate gradually to TypeScript, or enable `checkJs` with JSDoc |
| `force_orphan` deployment loses history | Consider official GitHub Pages actions with artifacts and environments |
| No deployment concurrency control | Add workflow `concurrency` to cancel or queue overlapping deploys |
| No custom domain | Add a custom domain and TLS if branding requires it |
| No analytics | Add privacy-friendly analytics only after explicit approval |
| No screenshots or media | Add optimized WebP/AVIF screenshots with dimensions and `srcset` |
| No site versioning | Add `site-v*` tags or a changelog if release history becomes useful |

### 8.5 Suggested delivery order

For every item:

1. Review the current structure.
2. Refactor only what the change requires.
3. Implement the feature.
4. Delete replaced code.
5. Update routes, sitemap, tests, and docs.
6. Verify with lint and build.
7. Commit once per feature.

1. Add `docs/architecture.md`, the feature spec, and the updated `AGENTS.md`.
2. Hide and archive the blog section.
3. Redesign the site shell and home page.
4. Add the original projects showcase.
5. Add the tools hub and QR generator.
6. Add the password generator.
7. Add release sync and download cards.
8. Add pre-rendering, metadata, sitemap, robots, and 404.
9. Add tests and CI checks.
10. Update the README and package metadata.
11. Deploy and submit sitemaps.

## 9. Open questions

- Is there a visual reference for “more modern”?
- Should the site expose an email address, or link only to GitHub?
- Should a custom domain replace `johntheprime.github.io`?
- Should privacy-friendly analytics be added?
- Should a custom 1200×630 Open Graph image be generated?
- Should FFmpeg Shared Libs appear under Tools downloads, or only under Projects?

## 10. References

- [Feature spec](features/website-redesign-and-seo.md)
- [AGENTS.md](../AGENTS.md)
- [Google Search Essentials](https://developers.google.com/search/docs/essentials)
- [Schema.org](https://schema.org/)
- [GitHub Pages documentation](https://docs.github.com/pages)
