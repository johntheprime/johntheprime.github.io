# AGENTS.md

Instructions for AI coding agents and human contributors working on this repository.

> **Standing engineering rule:** every feature request includes a repository-organization review.
> A feature is not complete until the code, data, routes, styles, tests, and docs are in the right place.
> Refactoring is proportional to the feature, but the review itself is mandatory.
> See **§4 Repository organization and continuous refactoring**.

## 1. Project introduction

This repository contains the personal website and portfolio of **John (`johntheprime`)**, a software engineer.

- Live site: `https://johntheprime.github.io/`
- GitHub: `https://github.com/johntheprime`

The site exists to:

- Introduce John and his engineering interests.
- Showcase original open-source projects.
- Provide free, privacy-friendly browser tools.
- Offer direct downloads for installable tools.
- Be discoverable by Google, Bing, and other search engines.

The site is intentionally not a blog at this stage. The previous blog section is hidden and its source content is archived under `docs/archive/blogs/`.

## 2. Quick facts

- **Stack:** React 19, Vite 7 (`rolldown-vite`), React Router 7.
- **Rendering:** static pre-rendering at build time plus client hydration.
- **Hosting:** GitHub Pages, deployed from the `gh-pages` branch.
- **Package manager:** npm.
- **Primary content:** structural data in `src/data/`; translatable copy in `src/i18n/content/`.
- **Locales:** `en` (default, unprefixed), `zh-Hans`, `zh-Hant`, `fr`, `it`, `de`, `es` (prefixed with `/<locale>/`).
- **Main routes:** `/`, `/projects/`, `/projects/:slug/`, `/tools/`, `/tools/qr-generator/`, `/tools/password-generator/`, `/tools/image-compressor/`, `/downloads/`, `/about/`, repeated under every locale prefix.
- **No backend.** All tools run locally in the browser.
- **Architecture:** see [`docs/architecture.md`](docs/architecture.md).
- **Feature spec:** see [`docs/features/website-redesign-and-seo.md`](docs/features/website-redesign-and-seo.md).

## 3. Repository content policy

The website showcases **only original repositories created and owned by John (`johntheprime`)**.

Hard rules:

- Include a repository only when GitHub reports `fork: false` and `owner.login === "johntheprime"`.
- Never list, link, name, or count forked repositories anywhere on the site.
- Do not display GitHub's `public_repos` count. That number includes forks.
- If a count is needed, compute it from original repos only and label it “original projects”.
- Exclude this website repository from the project showcase.
- Curate the list. Do not mirror every original repository.
- Re-check fork status whenever a project is added or updated.
- Chinese-language or bilingual original projects are allowed; mark the language clearly.

## 4. Repository organization and continuous refactoring

This is a permanent rule. Every future feature request MUST include a deliberate review of repository and code organization.

Do not bolt new code onto an outdated structure without checking whether the structure still fits.

These rules follow pragmatic-programmer principles:

- DRY: one authoritative source for data, metadata, and logic.
- Orthogonality: pages, data, pure logic, build scripts, and static files stay separate.
- Reversibility: avoid coupling that makes future changes expensive.
- Tracer bullets: ship a small end-to-end slice, then improve it.
- Broken windows: never leave dead code, duplication, stale docs, or inconsistent naming behind.
- Refactor early, in small verified steps.
- Good enough software: improve the structure the feature needs, not an imaginary future system.

### 4.1 The two deliverables of every feature

Every feature has two deliverables:

1. The user-visible behavior.
2. The repository left at least as well organized as before, usually better.

The organization review is mandatory. The refactor is proportional.

“No structural change needed” is a valid outcome only after checking:

- Is the code in the correct layer?
- Is existing code duplicated?
- Can something be deleted?
- Are data, metadata, and routes still in sync?
- Do the docs still describe reality?

### 4.2 Pragmatic scope

- Refactor what the feature touches or what blocks the feature.
- Structural changes required by the feature belong in that feature's single commit.
- Large, independent refactors are their own feature and their own commit.
- Do not mix unrelated refactors into a feature commit.
- Do not perform drive-by rewrites, mass reformatting, or speculative abstractions.
- Prefer deleting code over adding code.
- Keep behavior stable; verify with tests, lint, and build.
- Choose the simplest structure that makes the next change easy.

### 4.3 Before implementing a feature

1. Read the relevant pages, components, data, styles, scripts, routes, and docs.
2. Identify the correct layer for each change using the placement contract below.
3. Search for existing helpers, patterns, and data sources before creating new ones.
4. Decide the smallest coherent end-to-end change.
5. If the current structure makes the feature awkward, improve the structure first as part of the feature.
6. If the structural fix is large and independent, ship it first as its own feature commit.

### 4.4 Placement contract

| Change | Belongs in |
|---|---|
| Page composition and layout | `src/pages/` |
| Reusable UI | `src/components/` |
| Site, project, tool, and release data | `src/data/` |
| Translated copy and locale dictionaries | `src/i18n/content/` |
| Locale registry, path helpers, locale context | `src/i18n/` |
| Metadata, canonical URLs, hreflang, JSON-LD | `src/lib/` |
| Build-time generation and sync | `scripts/` |
| Static crawlable files | `public/` |
| Route definitions | `src/App.jsx` |
| Global tokens and layout styles | `src/styles/` |
| Page-specific styles | `src/styles/pages.css` or a colocated CSS file |
| Tests | Colocated with the tested module or under `tests/` |
| Documentation | `docs/` |
| Agent instructions | `AGENTS.md` |

Do not put these directly inside page components:

- Release fetching or selection.
- QR encoding logic.
- Password generation logic.
- SEO metadata construction.
- Sitemap generation.
- Large static data arrays.

### 4.5 During implementation

- Extract a component when markup or behavior is reused, or when a page becomes hard to read.
- Move pure logic into `src/lib/` so it can be tested.
- Keep data out of JSX.
- Keep route metadata in one authoritative place.
- Keep release selection in the sync script, not in components.
- Remove the code replaced by the feature in the same commit.
- Update every affected index: navigation, routes, sitemap generation, docs, and tests.
- Follow existing naming, file layout, and CSS conventions.
- Improve conventions only when the feature justifies it.
- Do not introduce a dependency when a small local implementation is clearer and safer.

### 4.6 After implementation

Complete this checklist before committing:

- [ ] New code is in the correct layer.
- [ ] Replaced code, routes, styles, and dependencies are deleted.
- [ ] No duplicated logic or CSS was introduced.
- [ ] No new dependency was added without justification.
- [ ] Navigation, routes, sitemap, and metadata are in sync.
- [ ] Every locale dictionary matches the English structure and placeholders.
- [ ] Tests cover the new behavior.
- [ ] `docs/architecture.md` is updated if structure, data flow, routes, dependencies, or build steps changed.
- [ ] `AGENTS.md` is updated if rules, commands, or workflows changed.
- [ ] `npm run lint` and `npm run build` pass.
- [ ] The feature is one commit on `main`.

### 4.7 Examples

Adding a tool:

1. Add metadata to `src/data/tools.js`.
2. Add the page under `src/pages/tools/`.
3. Extract testable logic to `src/lib/`.
4. Add the route, navigation, metadata, JSON-LD, and sitemap entry.
5. Add tests and update docs.
6. Commit once: `tools: add <name>`.

Adding a project:

1. Verify the repository is original (`fork: false`).
2. Add it to `src/data/projects.js`.
3. Add the detail page and metadata.
4. Add the sitemap entry and internal links.
5. Reuse `ProjectCard`; do not duplicate card markup.
6. Commit once: `projects: add <name>`.

Adding a feature that reveals a structural problem:

- If the fix is required or low-risk, include it in the feature commit.
- If the refactor is large and independent, ship it first as its own feature commit.
- Never hide an unrelated refactor inside a feature commit.

### 4.8 What “better organized” means

A change is better organized when it:

- Removes a source of duplication.
- Puts logic closer to its domain.
- Reduces the number of places that must change for one edit.
- Makes a future feature smaller.
- Deletes more than it adds.
- Leaves no stale docs or dead code.
- Keeps the build, routes, sitemap, and metadata consistent.

It is not better organized merely because it:

- Uses a new pattern.
- Adds an abstraction for one use case.
- Renames files without improving boundaries.
- Reformats unrelated code.
- Moves code around without deleting duplication.

## 5. How the project is developed

### 5.1 Content-driven React

Pages are ordinary React components. Metadata and project/tool content come from data files rather than hard-coded JSX where possible.

- `src/data/site.js` — name, URL, social links, structural navigation and skills.
- `src/data/projects.js` — curated original repositories and structural metadata.
- `src/data/tools.js` — tool catalog and structural metadata.
- `src/data/releases.json` — generated release metadata.
- `src/data/starred.json` — generated snapshot of recently starred repositories.
- `src/i18n/locales.js` — locale registry, path helpers, and hreflang alternates.
- `src/i18n/content/<locale>.js` — all human-readable copy for one locale.
- `src/i18n/index.js` — dictionary lookup, interpolation, and localized data helpers.
- `src/i18n/LocaleProvider.jsx` — locale context and localized link helpers.
- `src/lib/seo.js` — localized per-route titles, descriptions, canonicals, hreflang, and JSON-LD.
- `src/lib/structured-data.js` — locale-aware schema.org helpers.
- `src/lib/prototypes.js` — project prototype asset paths, public source URLs, and noindex injection.

### 5.2 Build-time pre-rendering

Search engine visibility depends on complete HTML being present before JavaScript runs.

`npm run build` must:

1. Run `vite build` for the client bundle.
2. Run `vite build --ssr src/entry-server.jsx` into `dist-ssr/`.
3. Run `node scripts/prerender.mjs`.
4. Produce nested `dist/<route>/index.html` files for every locale (105 pages).
5. Generate `dist/sitemap.xml` with `xhtml:link` locale alternates.
6. Generate `dist/404.html`.
7. Copy `robots.txt`, `favicon.svg`, `manifest.webmanifest`, and `.nojekyll` from `public/`.

Do not revert to `HashRouter`. Do not rely on client-side rendering for primary page copy.

### 5.3 Hydration

`src/main.jsx` hydrates existing markup:

- Use `hydrateRoot` when `#root` has children.
- Use `createRoot` in development when it is empty.
- Never read `window`, `document`, `localStorage`, or `crypto` during render.
- Browser-only values (generated passwords, stored theme, clipboard state) belong in `useEffect` or event handlers.

### 5.4 Styling

- Plain CSS with custom properties.
- Style files live in `src/styles/`.
- No CSS framework.
- Light and dark themes.
- Respect `prefers-reduced-motion`.
- Maintain WCAG 2.2 AA contrast.
- Mobile support is part of every feature, not a follow-up. Every page, tool, dialog, menu, and control must work on mobile out of the box:
  - Design and test at 320px and 375px widths as well as desktop.
  - No horizontal page overflow; grids and flex children collapse to one column when needed via `minmax(0, 1fr)` and `min-width: 0`.
  - Keep labels and section titles clearly separated from the content below them; do not rely on `<fieldset>`/`<legend>` border decoration for layout.
  - Touch interactions must work: use pointer events, set `touch-action` appropriately, and keep tap targets usable (at least 24px, ideally 44px for primary handles).
  - File inputs, downloads, copy buttons, and form controls must remain reachable and operable without hover.
  - Verify the feature in a real browser at mobile widths before committing; a desktop-only implementation is incomplete.
- Localize typography, not just words:
  - Chinese text must not split words mid-line. Use `word-break: keep-all` and `line-break: strict` on headings, labels, and short UI text so phrases such as 尊重 stay together; allow `overflow-wrap: anywhere` as a last-resort break.
  - French copy uses non-breaking spaces (`\u00A0`) before `: ; ! ? %` and inside « guillemets », so punctuation never starts a line.
  - German running text may use `hyphens: auto` for long compounds.
  - Re-check line breaks in the actual locale, not only in English. A layout that reads well in English can break a Chinese word or strand French punctuation.

### 5.5 SEO contract

Every route must have:

- A unique `<title>`.
- A unique meta description.
- A canonical URL with a trailing slash.
- Correct `html lang` and `og:locale`.
- hreflang alternates for every locale plus `x-default`.
- Correct `robots` meta.
- Open Graph and Twitter tags.
- JSON-LD.
- An entry in `sitemap.xml` with locale alternates.
- Full primary content in the pre-rendered HTML.

When adding a route:

1. Add the page component.
2. Add the route to the manifest in `App.jsx`; it is generated for every locale.
3. Add the base path to `src/lib/seo.js`.
4. Add its metadata and copy to every locale dictionary.
5. Add internal links so it is reachable within two clicks in every locale.
6. Run `npm run test` and `npm run build`, then confirm the generated HTML contains the content and localized metadata.

### 5.6 Release data

The Downloads page and project pages show the latest GitHub Release.

- `src/data/downloads.js` is the authoritative list of distributables: repo, kind, section, and optional project link.
- Project records in `src/data/projects.js` carry no release fields.
- Run `npm run sync:releases` manually or during CI.
- The script queries GitHub Releases and writes `src/data/releases.json`, keyed by repository.
- Use `GITHUB_TOKEN` in CI to avoid low rate limits.
- Prefer the newest non-prerelease; fall back to the newest pre-release and label it.
- Do not use `/releases/latest` alone because it excludes pre-releases.
- Never call the GitHub API from the browser.
- If the API fails, keep the committed data and continue the build.

### 5.7 Starred repositories

The Projects page ends with a “Recently starred” section that shows what John is focused on right now.

- Run `npm run sync:stars` manually or during CI.
- The script reads the GitHub starred list newest first and writes `src/data/starred.json`.
- Exclude forks, archived repositories, and `johntheprime/johntheprime.github.io`.
- Keep nine entries and sort by `starredAt` descending so the section reflects recent focus.
- Keep the committed snapshot if the API fails.
- Never call the GitHub API from the browser.
- A scheduled workflow (`.github/workflows/sync-stars.yml`) refreshes the snapshot, commits it to `main`, and dispatches the deploy when it changed.
- Keep the star snapshot refresh in its own commit (`starred: refresh recent GitHub stars`); do not mix it with feature work.

### 5.8 Project UX prototypes

Some original projects keep a self-contained `docs/ux-prototype.html` in their public GitHub repository.

- Declare the repo-relative path with the optional `prototype` field in `src/data/projects.js`.
- Run `npm run sync:prototypes` manually or during CI. `scripts/sync-prototypes.mjs` fetches the file from the public project repository, never from the local filesystem.
- The script writes `public/prototypes/<slug>/index.html`, marks it `noindex,follow`, and keeps the previous snapshot if the file is missing, removed upstream, or the fetch fails. Never delete the local snapshot just because it disappeared upstream.
- The daily snapshot workflow (`.github/workflows/sync-stars.yml`) refreshes both stars and prototypes and commits changed snapshots separately. The deploy workflow also runs the sync before building.
- Project detail pages render `PrototypeDemo`, which lazy-loads the demo in a sandboxed iframe on user action and links to the full-screen copy. Never add `allow-same-origin` to the iframe sandbox.
- Prototypes must remain self-contained and local: no network requests, uploads, or third-party scripts.
- Never call GitHub or fetch prototypes from the browser.

### 5.9 Internationalization

English is the source locale. Every other locale must stay structurally and semantically in sync.

Rules:

- English is the default and is served without a prefix.
- Every other locale is served from `/<prefix>/...`.
- All copy lives in `src/i18n/content/<locale>.js`; do not hard-code translatable strings in components.
- Structural data lives once in `src/data/`; dictionaries hold only translatable copy keyed by slug or structural key.
- Use `content` and `path()` from `useLocale()` inside components. Never build localized links by hand.
- Locale codes and HTML language tags live in `src/i18n/locales.js`.
- When English copy changes, update every other locale in the same commit. This is mandatory, not a follow-up.
- Write natural localized copy. Do not paste literal translations that read awkwardly in the target language.
- `src/i18n/i18n.test.js` enforces key parity, value types, placeholder parity, and project/tool coverage. A missing translation fails `npm run test`.
- Dates use `Intl.DateTimeFormat` with the locale's `intl` identifier.
- Generated UI messages (validation, errors, strength labels) use stable codes/keys that components localize.
- Every localized route gets its own canonical URL, `html lang`, `og:locale`, hreflang alternates, and sitemap entry.
- `x-default` points at the English page.
- Localized routes must be present in the pre-rendered HTML, not only after hydration.

## 6. How the project is released

### 6.1 Website deployment

1. Push to `main`.
2. GitHub Actions runs `.github/workflows/deploy.yml`.
3. The workflow runs `npm ci`, lint, tests, release, star, and prototype sync, build, and the dist check.
4. `peaceiris/actions-gh-pages` publishes `dist` to `gh-pages`.
5. GitHub Pages serves `https://johntheprime.github.io/`.
6. `force_orphan: true` keeps the deploy branch clean.

`public/.nojekyll` must exist so GitHub Pages does not run Jekyll and does not ignore generated files.

### 6.2 Latest release links

App and extension releases are published from their own repositories, not this one:

- `johntheprime/pocket_weibo`
- `johntheprime/youtube-comments`
- `johntheprime/juejin-comments`
- `johntheprime/ffmpeg_shared_libs`

This site only links to them.

After a new app/extension release:

1. Run `npm run sync:releases`.
2. Review `src/data/releases.json`.
3. Commit the updated data.
4. Deploy.

Release cards must show version, date, file size, channel, primary asset, secondary assets, and a release-notes link. Never render a button for a missing asset. A new distributable is added to `src/data/downloads.js`, not to the project catalogue.

### 6.3 Search engine submission

After deployment:

1. Open Google Search Console.
2. Submit `https://johntheprime.github.io/sitemap.xml`. It covers every locale through `xhtml:link` alternates, so no per-locale sitemaps are needed.
3. Open Bing Webmaster Tools and submit the same sitemap.
4. Use URL Inspection to request indexing for new pages in each locale.
5. Keep the GitHub profile website field pointed at the site.

## 7. Git and commit rules

### 7.1 One commit per feature

This repository follows a strict **one commit per feature** rule.

A feature is a coherent, reviewable, shippable change, for example:

- Add the password generator.
- Add the QR generator.
- Add project detail pages.
- Add build-time SEO pre-rendering.
- Add latest-release download sync.
- Fix mobile navigation accessibility.
- Add architecture documentation.

Rules:

- `main` must receive exactly one commit per feature.
- Use a feature branch and squash-merge it.
- Do not mix unrelated refactors, formatting, content changes, or dependency updates in one commit.
- Include the feature's documentation and tests in the same commit.
- Keep generated release-data refreshes separate: `releases: refresh latest download data`.
- Never commit `dist/`, `node_modules/`, secrets, local `.env` files, or editor files.
- Run `npm run lint` and `npm run build` before committing.

Commit message format:

```text
<area>: <imperative summary>
```

Examples:

```text
seo: prerender routes and generate sitemap
projects: add PocketWeibo detail page
tools: add password generator
tools: add QR code generator with SVG and PNG export
tools: add image compressor, converter, cropper, and text overlay
releases: sync latest GitHub release assets
a11y: add skip link and mobile navigation
docs: add architecture and agent guide
i18n: add Simplified Chinese, Traditional Chinese, French, Italian, German, and Spanish
```

### 7.2 Pull before starting work and before committing

- GitHub Actions pushes scheduled `starred: refresh recent GitHub stars` and `prototypes: refresh project UX prototypes` commits to `main` (see `.github/workflows/sync-stars.yml`), so local `main` can diverge while work is in progress.
- **Always** run `git pull` from `main` before starting any code changes. Never begin editing files on a stale checkout.
- Before every commit, run `git pull` from `main` again. This repository sets `pull.rebase false` locally so diverged branches are merged, not rebased.
- Resolve any conflicts and rerun the required checks before committing.
- Keep remote generated commits intact and never force-push `main`.

### 7.3 Refactoring and commits

- Refactoring required by a feature belongs in that feature's single commit.
- An independent, large refactor is its own feature and its own commit.
- Do not mix unrelated refactors, formatting, or dependency updates into a feature commit.
- A feature commit is not complete until the organization checklist in §4.6 is satisfied.

## 8. Repository map

```text
.github/workflows/deploy.yml   Build and GitHub Pages deployment
.github/workflows/sync-stars.yml  Scheduled starred-repository and prototype snapshot refresh
docs/architecture.md           Current and target architecture
docs/features/                 Feature documents
docs/archive/blogs/            Archived blog posts, not linked from the site
public/                        robots.txt, favicon.svg, manifest, .nojekyll, prototypes/
scripts/prerender.mjs          Static route generation, localized head, sitemap
scripts/check-dist.mjs         Dist validation (105 pages, hreflang, assets, prototypes)
scripts/sync-releases.mjs      GitHub Releases metadata sync
scripts/sync-stars.mjs         GitHub starred-repository snapshot sync
scripts/sync-prototypes.mjs    Public-repository project UX prototype sync
src/data/                      Site, project, tool, download, release, and star data
src/i18n/                      Locale registry, context, and localized copy
src/i18n/content/              One dictionary per locale
src/lib/                       SEO, structured-data, and pure logic helpers
src/components/                Shared UI
src/pages/                     Route components
src/styles/                    CSS tokens, layout, components, pages
src/entry-server.jsx           Server render entry
src/main.jsx                   Client hydration entry
src/App.jsx                    Route definitions for every locale
AGENTS.md                      This file
```

## 9. Commands

```bash
npm install            # Install dependencies
npm run dev            # Start Vite dev server
npm run lint           # Run ESLint
npm run test           # Run unit tests
npm run check:dist     # Verify prerendered HTML, sitemap, 404, and assets
npm run build          # Build and pre-render all routes
npm run preview        # Preview the production build
npm run sync:releases  # Refresh GitHub Release metadata
npm run sync:stars     # Refresh the recent GitHub stars snapshot
npm run sync:prototypes  # Refresh project UX prototype snapshots
```

Requirements:

- Node.js 20.19+ or 22.12+.
- npm.

## 10. Content workflows

### 10.1 Add a project

Before adding a project, verify:

```bash
curl -s https://api.github.com/repos/johntheprime/<repo> | grep '"fork"'
```

The result must be `"fork": false`.

Then:

1. Add a structural entry to `src/data/projects.js`.
2. Include slug, name, repo, category key, language, stack, license, status key, and dates.
3. If the repository has `docs/ux-prototype.html`, add `prototype: "docs/ux-prototype.html"` and run `npm run sync:prototypes`.
4. Add copy under `projects.<slug>` in every `src/i18n/content/<locale>.js` dictionary (tagline, summary, description, highlights). Write natural localized copy, not literal translations.
5. Add the project to the route list in `src/lib/seo.js` automatically via `src/data/projects.js`.
6. Link it from `/projects/` and, if featured, from home.
7. Run `npm run lint`, `npm run test`, and `npm run build`.
8. Confirm `dist/projects/<slug>/index.html` and the localized equivalents contain the description.

### 10.2 Add a tool

1. Add the page component under `src/pages/tools/`.
2. Add structural metadata to `src/data/tools.js` (slug, path, icon, status key); add the route to the manifest in `src/App.jsx`.
3. Add copy under `tools.<slug>` in every locale dictionary: name, SEO title, tagline, description, features, and FAQs.
4. Add unique metadata, `WebApplication` JSON-LD, and optional `FAQPage` JSON-LD.
5. Add static explanatory content around the widget and localize it in every dictionary.
6. Ensure the widget works without sending data to a server and localize any generated messages via stable codes/keys.
7. Add the tool card to `/tools/`.
8. Add the URL to the sitemap for every locale.

### 10.2.1 Add a download

1. Add an entry to `src/data/downloads.js` with slug, repo, kind (`app`, `extension`, or `library`), section (`installable` or `developer`), name, and optional `projectSlug`.
2. Ensure `src/data/releases.json` contains release metadata for the repository (run `npm run sync:releases`).
3. Do not add release fields to `src/data/projects.js`.
4. Run `npm run test`; `src/data/downloads.test.js` checks unique slugs and repositories, known kinds and sections, and project links.
5. Run `npm run build` and confirm `dist/downloads/index.html` lists the card.

### 10.3 Add a route

Every new base route needs all of the following:

- Page component.
- Entry in the route manifest in `src/App.jsx` (generated for every locale automatically).
- Base path and metadata in `src/lib/seo.js`.
- Copy for every locale dictionary.
- Prerender entry and sitemap entry (both derived from `src/lib/seo.js`).
- Internal links in every locale.

### 10.3.1 Update copy

When English copy changes:

1. Update `src/i18n/content/en.js`.
2. Update every other locale dictionary in the same commit.
3. Run `npm run test`; the parity test fails on any missing key, placeholder, or collection.
4. Run `npm run build` and `npm run check:dist`.

### 10.4 Hide or archive content

- Remove the route and navigation entry.
- Remove unused code and dependencies.
- Move reusable source content to `docs/archive/`.
- Do not leave dead imports or unreachable pages in `src/`.

## 11. SEO rules

- Use clean URLs, not hash URLs.
- Pre-render every indexable route, in every locale.
- One `h1` per page.
- Descriptive link text.
- Unique title and description per page and locale.
- Canonical URL with trailing slash.
- Correct `html lang`, `og:locale`, and hreflang alternates; `x-default` points at English.
- `robots.txt` allows crawling; 404 uses `noindex`.
- Sitemap uses absolute URLs and lists locale alternates for each page.
- Project and tool content must be present in raw HTML.
- Use semantic elements: `header`, `nav`, `main`, `section`, `article`, `footer`, `time`.
- Add `BreadcrumbList` JSON-LD on subpages.
- Keep internal linking strong and stay in the active locale.
- Do not add text that only appears after hydration if it is important for search.

## 12. Design rules

- Modern bento/editorial layout.
- Warm light theme and near-black dark theme.
- One accent color; avoid rainbow palettes.
- Rounded corners, thin borders, restrained shadows.
- Large, tight headings; readable body text.
- Sticky header with mobile navigation.
- Visible focus states.
- Skip-to-content link.
- Reduced-motion support.
- No external tracking or third-party scripts.

## 13. Quality gates

Before committing:

```bash
npm run lint
npm run test
npm run build
npm run preview
```

Verify:

- Every route returns 200 in `dist`.
- All 105 localized pages exist (`npm run check:dist`).
- `/404.html` exists and contains `noindex`.
- Raw HTML contains project and tool text in every locale.
- The Projects page contains the recent-stars section, and the snapshot excludes forks, archived repos, and this website.
- Titles and descriptions are unique across all locales.
- Every page has correct `html lang`, canonical, and 8 hreflang links (7 locales + `x-default`).
- Sitemap URLs correspond to generated pages and carry locale alternates.
- JSON-LD parses.
- QR generator downloads work and validation messages are localized.
- Image compressor converts, crops, and overlays text locally with localized validation messages and no uploads.
- Password generator uses `crypto.getRandomValues` and shows localized strength labels.
- No console errors.
- Mobile layout and keyboard navigation work at 320px and 375px in every locale, including the language switcher, tools, crop handles, and menus; no horizontal overflow.
- Theme toggle persists.
- Localized typography is correct: no Chinese words split mid-line, French punctuation never starts a line, and headings do not overflow in any locale.
- The repository-organization checklist in §4.6 is complete.
- `docs/architecture.md` reflects the current structure.
- `AGENTS.md` reflects the current rules and commands.
- No dead code, duplicate CSS, or orphaned routes were left behind.
- No forked repository appears in project data, page copy, counts, or links.
- `main` contains one commit per feature.

## 14. Security and privacy

- Password generation must use `crypto.getRandomValues`, never `Math.random`.
- Never store, log, or transmit generated passwords.
- QR generation must happen locally; do not send input to an API.
- Escape all JSON-LD serialization.
- Do not use `dangerouslySetInnerHTML` for user content.
- External links use `rel="noopener noreferrer"`.
- Avoid unnecessary third-party dependencies.
- Do not add analytics or tracking without explicit approval.

## 15. Gotchas

- `react-router` v7 exports `StaticRouter`; use it for pre-rendering.
- `HashRouter` breaks crawlable URLs; do not reintroduce it.
- GitHub Pages does not run a server; every route must have a static file.
- GitHub Pages needs `.nojekyll`.
- `/releases/latest` ignores pre-releases; query the releases list.
- Release asset names are versioned; refresh `releases.json` after each release.
- Star snapshots are build-time only; refresh `starred.json` with `npm run sync:stars`, never with a browser fetch.
- Prototype snapshots are fetched from public project repositories with `npm run sync:prototypes`; keep the existing snapshot if upstream removes or changes the file, and never use a local filesystem path.
- Avoid reading browser APIs during render to prevent hydration mismatches.
- Keep canonical and internal links consistent about trailing slashes.
- Use `path()` from `useLocale()` for internal links; it keeps navigation inside the active locale.
- A missing key in any locale dictionary fails `npm run test`; add the string to all seven at once.
- Localized strings are not 1:1 translations; punctuation and word order differ. Never build strings by concatenating translated fragments.
- Do not commit `dist`.
- Do not remove the 404 page or sitemap generation.
- Do not reintroduce blogs unless a new content and SEO plan is approved.

## 16. Related docs

- [`docs/architecture.md`](docs/architecture.md)
- [`docs/features/website-redesign-and-seo.md`](docs/features/website-redesign-and-seo.md)
- [`docs/features/multilingual-site.md`](docs/features/multilingual-site.md)
- [`docs/features/starred-repositories.md`](docs/features/starred-repositories.md)
