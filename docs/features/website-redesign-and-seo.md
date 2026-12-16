# Website Redesign, Project Showcase, Tools, and Search Engine Discoverability

- **Status:** Implemented
- **Owner:** John (`johntheprime`)
- **Last updated:** 2026-12-16
- **Related:** [`docs/architecture.md`](../architecture.md) · [`AGENTS.md`](../../AGENTS.md)

## 1. Summary

Rebuild `https://johntheprime.github.io/` as a modern engineering portfolio that search engines can crawl and index without executing JavaScript.

The redesign will:

- Hide the blog section and archive its content. Blogs are not the focus at this stage.
- Add a curated **Projects** showcase of original public repositories.
- Keep **Tools** and add privacy-friendly, client-side utilities: a **QR code generator**, a **password generator**, and an **image compressor**.
- Add an organized **Downloads** area that surfaces the latest GitHub Release for each installable tool, with direct asset links and release notes.
- Pre-render every route at build time so crawlers receive complete HTML, unique metadata, and structured data.
- Present a modern, responsive, accessible interface with light/dark themes.

## 2. Why this change

The current site is a client-rendered SPA using `HashRouter`.

Problems:

- URLs such as `/#/blogs` are treated as one URL by many crawlers.
- The raw HTML contains only `<div id="root"></div>`; page content and links require JavaScript.
- Every route shares one generic title and description.
- There is no canonical URL, Open Graph metadata, Twitter card, JSON-LD, `robots.txt`, or `sitemap.xml`.
- Unknown paths do not have a meaningful 404 page.
- The blog is not the current focus; projects are the stronger portfolio signal.
- The Tools page is empty even though there are useful tools to publish.

Success criteria:

- 100% of public routes have a unique title, description, canonical URL, and full content in the raw HTML.
- Every route is listed in `sitemap.xml`.
- Clean URLs without hash fragments.
- Latest release downloads are current within one deployment.
- No runtime calls to the GitHub API.
- Target Lighthouse scores: SEO 100, Accessibility 95+, Performance 90+ on mobile.

## 3. Non-goals

- No backend, database, authentication, CMS, or analytics platform.
- No blog route, RSS feed, or comments at this stage.
- No automatic publishing of app/extension releases from this repository.
- No forks in the project showcase.
- No client-side GitHub API calls.

### 3.1 Repository selection policy

Only repositories created and owned by John (`johntheprime`) may appear on the site.

- Include only repositories where GitHub reports `fork: false` and `owner.login === "johntheprime"`.
- Never list, link, name, or count forked repositories.
- Do not publish GitHub's `public_repos` count; it includes forks.
- If a count is shown, compute it from original repositories only and label it “original projects”.
- Exclude this website repository from the showcase.
- Curate the list; do not mirror every original repository.
- Re-check fork status whenever a project is added.

## 4. Routes

| Route | Purpose |
|---|---|
| `/` | Home: intro, selected projects, tools, skills, links |
| `/projects/` | All original projects, grouped by category |
| `/projects/pocket-weibo/` | PocketWeibo detail page |
| `/projects/youtube-comments/` | YouTube Comments Downloader detail page |
| `/projects/juejin-comments/` | Juejin Comment Exporter detail page |
| `/projects/fastapi-notes/` | FastAPI Notes detail page |
| `/projects/tender-crawler/` | Tender Crawler detail page |
| `/projects/zpython/` | zpython detail page |
| `/projects/ffmpeg-shared-libs/` | FFmpeg Shared Libs detail page |
| `/tools/` | Browser tools index |
| `/tools/qr-generator/` | QR code generator |
| `/tools/password-generator/` | Password generator |
| `/tools/image-compressor/` | Image compressor, converter, cropper |
| `/downloads/` | Downloads |
| `/about/` | About, skills, contact |
| `/404.html` | Real 404 page with `noindex` |

Legacy hash URLs redirect:

- `/#/blogs...` → `/projects/`
- `/#/tools` → `/tools/`
- `/#/about` → `/about/`
- `/#/` → `/`

## 5. Content model

```text
src/data/site.js        # Name, role, URL, social links, navigation
src/data/projects.js    # Curated project catalog
src/data/tools.js       # Tool catalog and metadata
src/data/releases.json  # Generated from GitHub Releases API
```

Project shape:

```js
{
  slug: "pocket-weibo",
  name: "PocketWeibo",
  repo: "johntheprime/pocket_weibo",
  tagline: "A local-first, Weibo-style notes app for Android.",
  description: ["Long-form paragraph one.", "Long-form paragraph two."],
  category: "Apps",
  language: "Kotlin",
  stack: ["Kotlin", "Android", "AlarmManager"],
  highlights: ["Multiple identities", "Offline-first", "Voice comments"],
  license: "MIT",
  featured: true,
  status: "Active",
  created: "2026-04-12",
  updated: "2026-12-13",
  release: { repo: "johntheprime/pocket_weibo", primaryAsset: "apk" }
}
```

Release shape:

```js
{
  repo: "johntheprime/pocket_weibo",
  tag: "v3.79.0",
  name: "PocketWeibo v3.79.0 (231)",
  url: "https://github.com/johntheprime/pocket_weibo/releases/tag/v3.79.0",
  publishedAt: "2026-11-27T16:48:48Z",
  prerelease: false,
  assets: [
    {
      name: "pocket-weibo-release-v3.79.0-231-r46-1.apk",
      url: "https://github.com/.../pocket-weibo-release-v3.79.0-231-r46-1.apk",
      size: 2959015,
      kind: "apk"
    }
  ]
}
```

## 6. Projects

Seven original public repositories are included. Forks are excluded.

| Project | Slug | Language | Category | Release |
|---|---|---|---|---|
| PocketWeibo | `pocket-weibo` | Kotlin | Apps | v3.79.0 APK |
| YouTube Comments Downloader | `youtube-comments` | JavaScript | Browser tools | v1.6.0-build.1 pre-release, ZIP/CRX |
| Juejin Comment Exporter | `juejin-comments` | JavaScript | Browser tools | No release; install from source |
| FastAPI Notes | `fastapi-notes` | Python | Web and learning | No release; source |
| Tender Crawler | `tender-crawler` | Rust, Vue 3 | Web and data | No release; source |
| zpython | `zpython` | Zig | Systems and languages | No release; source |
| FFmpeg Shared Libs | `ffmpeg-shared-libs` | Shell | Build and infrastructure | `main` tarball |

### 6.1 Original-only guarantee

All seven projects above are original repositories owned by `johntheprime` and are not forks.

Forks and third-party repositories are intentionally excluded from project data, page copy, counts, and links. The site must never imply that forked repositories are John's original work.

About-page copy must not display a total public repository count. That number includes forks. Use “selected original projects”, “open-source work”, or the explicit count of curated original projects instead.

### 6.2 Grouping on `/projects/`

- **Apps:** PocketWeibo
- **Browser tools:** YouTube Comments, Juejin Comments
- **Web and data:** FastAPI Notes, Tender Crawler
- **Systems and infrastructure:** zpython, FFmpeg Shared Libs

### 6.3 Featured on home

- PocketWeibo
- YouTube Comments Downloader
- FastAPI Notes
- zpython

Each project detail page must include:

- Unique `h1`, title, description, and canonical URL.
- What the project does.
- Why it is interesting.
- Key features or highlights.
- Tech stack.
- Links to source code and, when available, latest release.
- Related projects.
- Breadcrumb navigation.
- `SoftwareSourceCode` JSON-LD.

## 7. Tools

### 7.1 QR Code Generator (`/tools/qr-generator/`)

Features:

- Encode text or URLs.
- Adjustable size.
- Error correction level.
- Download as SVG or PNG.
- Live preview.
- Client-side generation only; no upload and no external API.
- Validation and a clear error message when input exceeds QR capacity.

SEO content:

- H1: “QR Code Generator”
- Short explanation of static QR codes.
- Privacy note: generated locally in the browser.
- FAQ: “Do QR codes expire?”, “Are my QR codes uploaded?”, “Can I print or use them commercially?”.
- `WebApplication` and `FAQPage` JSON-LD.

### 7.2 Password Generator (`/tools/password-generator/`)

Features:

- Length from 8 to 64 characters.
- Uppercase, lowercase, numbers, and symbols toggles.
- Exclude ambiguous characters (`I`, `l`, `1`, `O`, `0`, `o`).
- Guarantee at least one character from each selected set.
- Cryptographically secure generation using `crypto.getRandomValues`.
- Entropy estimate and strength label.
- Copy button with accessible feedback.
- No storage, no history, no network requests.

SEO content:

- H1: “Password Generator”
- Explanation of local generation and entropy.
- FAQ: “Is this safe?”, “How are passwords generated?”, “How long should a password be?”.
- `WebApplication` and `FAQPage` JSON-LD.

### 7.3 Image Compressor (`/tools/image-compressor/`)

Features:

- Upload or drop a PNG, JPEG, WebP, GIF, or AVIF image up to 30 MB.
- Convert to WebP, JPEG, or PNG with a quality slider for lossy formats.
- Cap the longest side to resize photos down without upscaling.
- Crop with a draggable, resizable box, free or fixed aspect ratios
  (1:1, 4:3, 16:9), and keyboard support.
- Optional text overlay with size, color, contrast outline, and nine positions.
- Live output preview, size comparison, and download; everything runs locally.

SEO content:

- H1: “Image Compressor”
- Explanation of local Canvas processing, cropping, and text overlay.
- Privacy note: images are never uploaded or sent to a third party.
- FAQ: “Are my images uploaded anywhere?”, “Which format should I choose?”,
  “Why is the output sometimes larger than the input?”, “Can I remove the crop
  or text later?”.
- `WebApplication` and `FAQPage` JSON-LD.

### 7.4 Downloads page (`/downloads/`)

Organize downloads into two sections:

1. **Installable tools** — PocketWeibo, YouTube Comments, Juejin Comments.
2. **Developer downloads** — FFmpeg Shared Libs.

Download entries live in `src/data/downloads.js`, independent of the project
catalogue; project detail pages link to their download entry when one exists.

Each release card shows:

- Tool name and platform.
- Version and release date.
- Stable or pre-release badge.
- File name and formatted size.
- Primary download button.
- Secondary assets.
- “Release notes” link.
- “All releases” link.

Primary asset rules:

- Android APKs: `.apk`.
- Chrome/Edge extensions: `.zip` is primary because “Load unpacked” is the recommended install path; `.crx` is secondary.
- Checksums: show `SHA256SUMS.txt` as a verified secondary link.
- Libraries: `.tar.bz2`, `.tar.gz`, or `.zip`.
- Never render a download button for an asset that does not exist.

Latest release selection:

- Query `GET /repos/{owner}/{repo}/releases?per_page=10`.
- Exclude drafts.
- Prefer the newest non-prerelease.
- If no stable release exists, use the newest pre-release and label it clearly.
- Do not use `/releases/latest` alone because it excludes pre-releases.
- Cache the result in `src/data/releases.json` at build time.
- Fall back to the committed JSON if the API fails.

Current release matrix as of 2026-12-14:

| Tool | Platform | Latest | Channel | Primary asset |
|---|---|---|---|---|
| PocketWeibo | Android | v3.79.0 (231) | Stable | `pocket-weibo-release-v3.79.0-231-r46-1.apk` |
| YouTube Comments Downloader | Chrome/Edge | v1.6.0-build.1 | Pre-release | `youtube-comments-1.6.0.zip` |
| Juejin Comment Exporter | Chrome/Edge | None | Source only | Source ZIP / repository |
| FFmpeg Shared Libs | Android build | `main` / v6.1.2 asset | Build artifact | `ffmpeg_android_shared_libs-v6.1.2.tar.bz2` |

Stable latest-release pages:

- `https://github.com/johntheprime/pocket_weibo/releases/latest`
- `https://github.com/johntheprime/youtube-comments/releases`
- `https://github.com/johntheprime/juejin-comments`
- `https://github.com/johntheprime/ffmpeg_shared_libs/releases`

Future enhancement, outside this repository:

- Upload stable alias assets such as `pocket-weibo-latest.apk` and `youtube-comments-latest.zip` so the site can use permanent `releases/latest/download/...` URLs.

## 8. Design direction

Working direction: **modern bento editorial**.

- Light and dark themes, following `prefers-color-scheme` with a persisted manual toggle.
- Warm neutral background in light mode; near-black surfaces in dark mode.
- One strong accent: cobalt blue with a subtle cyan gradient, used sparingly.
- Bento-style home page: large intro tile, featured project tiles, tools tile, stack tile, contact tile.
- Oversized `clamp()` headings with tight tracking.
- Self-hosted `Inter Variable` for UI and `JetBrains Mono` for labels, versions, and metadata; system fallbacks if fonts are unavailable.
- Cards with 16–24px radii, 1px borders, subtle inner highlights, and restrained hover elevation.
- Sticky glass header with a responsive mobile sheet.
- Subtle dot-grid or radial background; no stock photography.
- Motion limited to 150–250ms transitions; respect `prefers-reduced-motion`.
- Accessible focus rings, skip link, semantic landmarks, one `h1` per page.
- WCAG 2.2 AA contrast.
- No layout shift from fonts or images.

If a specific reference style is provided before implementation, adjust the visual layer without changing the information architecture or SEO requirements.

## 9. SEO architecture

### 9.1 Rendering

- Replace `HashRouter` with `BrowserRouter`.
- Pre-render every route at build time using React DOM server rendering and React Router `StaticRouter`.
- Output nested `dist/<route>/index.html` files.
- Hydrate the existing markup on the client with `hydrateRoot`.
- Add `public/.nojekyll` so GitHub Pages serves all files.
- Generate a real `dist/404.html` with `noindex`.
- Keep trailing slashes consistent in links, canonicals, and the sitemap.

### 9.2 Metadata

Every route receives:

- Unique `<title>`.
- Unique meta description.
- Canonical URL.
- `robots` meta (`index,follow` or `noindex` for 404).
- Open Graph tags.
- Twitter card tags.
- Favicon and theme color.
- JSON-LD.

Titles:

- Home: `John — Software Engineer, Open-Source Tools & Projects`
- Projects: `Projects — Open-Source Apps & Developer Tools | John`
- Project detail: `<Project> — <Tagline> | John`
- Tools: `Web Tools — Free Browser Utilities That Run Locally | John`
- QR: `QR Code Generator — Free, Private, No Upload | John`
- Password: `Password Generator — Secure, Local, Cryptographically Random | John`
- Image: `Image Compressor, Converter & Cropper — Free, Private | John`
- About: `About John — Software Engineer | John`

### 9.3 Structured data

Use a single `@graph` per page with stable `@id` values:

- `Person`
- `WebSite`
- `ProfilePage` on `/about/`
- `CollectionPage` + `ItemList` on `/projects/`, `/tools/`, and `/downloads/`
- `SoftwareSourceCode` on project pages
- `WebApplication` on tool pages
- `FAQPage` on tool pages
- `BreadcrumbList` on subpages

Escape `<` characters when serializing JSON-LD.

### 9.4 Crawl files

`public/robots.txt`:

```txt
User-agent: *
Allow: /

Sitemap: https://johntheprime.github.io/sitemap.xml
```

Generate `sitemap.xml` during the build:

- Include every indexable route.
- Exclude `/404.html`.
- Use absolute URLs with trailing slashes.
- Use project `updated` dates for project pages and the build date for index pages.
- Set sensible priorities: home `1.0`, projects/tools `0.9`, featured projects `0.8`, others `0.6–0.7`, about `0.6`.

### 9.5 Internal linking and content

- Every page reachable within two clicks from home.
- Descriptive link text; avoid “click here”.
- Breadcrumbs on project and tool pages.
- Related-project links.
- Original descriptive copy; do not paste entire READMEs.
- Project pages should contain 150–300 words of useful content.
- Tool pages must include static explanatory content and FAQs around the interactive widget.

### 9.6 Performance

- Pre-rendered HTML gives crawlers and users immediate content.
- Remove `react-markdown` because the blog is hidden.
- Add only `qrcode.react` for QR generation.
- Avoid external font and image requests where possible.
- Lazy-load below-the-fold images if any are added.
- Keep the initial JS bundle small; avoid heavy UI libraries.

### 9.7 After deployment

- Verify the site in Google Search Console and Bing Webmaster Tools.
- Submit `https://johntheprime.github.io/sitemap.xml`.
- Use URL Inspection to request indexing for key pages.
- Update the GitHub profile website field to the site URL.
- Pin the strongest repositories and add GitHub topics/descriptions.
- Periodically check `site:johntheprime.github.io`.

## 10. Build and implementation plan

Dependencies:

- Remove: `react-markdown`.
- Add: `qrcode.react` (React 19 compatible, SSR-friendly SVG output).
- Optional: self-hosted variable fonts.

Build pipeline:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "vite build && node scripts/prerender.mjs",
    "preview": "vite preview",
    "lint": "eslint .",
    "test": "vitest run",
    "check:dist": "node scripts/check-dist.mjs",
    "sync:releases": "node scripts/sync-releases.mjs"
  }
}
```

Target file structure:

```text
src/
  data/
    site.js
    projects.js
    tools.js
    releases.json
  lib/
    seo.js
    structured-data.js
    password.js
    qr.js
    release-assets.js
    releases.js
  components/
    Header.jsx
    Footer.jsx
    ProjectCard.jsx
    ToolCard.jsx
    ReleaseCard.jsx
    ScrollToTop.jsx
  pages/
    Home.jsx
    Projects.jsx
    ProjectDetail.jsx
    About.jsx
    NotFound.jsx
    tools/
      Tools.jsx
      QRGenerator.jsx
      PasswordGenerator.jsx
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
  sync-releases.mjs
public/
  robots.txt
  favicon.svg
  manifest.webmanifest
  .nojekyll
docs/
  architecture.md
  features/
    website-redesign-and-seo.md
  archive/
    blogs/
AGENTS.md
```

Prerender flow:

1. Run `vite build`.
2. Start Vite in middleware mode and load `src/entry-server.jsx`.
3. Render each route with `StaticRouter` and `renderToString`.
4. Inject rendered HTML into the built `dist/index.html`.
5. Replace the default title, description, and canonical with route-specific values.
6. Append Open Graph, Twitter, and JSON-LD tags.
7. Write nested `index.html` files.
8. Generate `sitemap.xml`.
9. Generate `404.html` with `noindex`.

Hydration:

- Use `hydrateRoot` when the root element already has children.
- Use `createRoot` in development when the root is empty.
- Do not read `window`, `localStorage`, or `crypto` during render.
- Generate passwords in `useEffect` after mount to avoid hydration mismatch.

Release sync:

- Read release-enabled repos from `projects.js`.
- Fetch `GET /repos/{repo}/releases?per_page=10`.
- Exclude drafts and apply the stable/pre-release preference.
- Normalize assets and write `src/data/releases.json`.
- Use `GITHUB_TOKEN` when available.
- On failure, keep the previous JSON and exit successfully with a warning.
- Do not fetch releases from the browser.

## 11. Acceptance criteria

- [x] Blog route and navigation entry are hidden; source posts are archived.
- [x] Home, Projects, seven project details, Tools, two tool pages, About, and 404 exist.
- [x] All routes use clean URLs and pre-rendered HTML.
- [x] Raw HTML contains project and tool content, not just an empty root.
- [x] Every route has a unique title, description, canonical, and correct robots meta.
- [x] Open Graph and Twitter tags are present.
- [x] JSON-LD validates for Person, WebSite, projects, tools, and breadcrumbs.
- [x] `robots.txt` and `sitemap.xml` are deployed.
- [x] Unknown paths serve a real 404 page with `noindex`.
- [x] Downloads show the latest stable or pre-release asset with version, size, and release link.
- [x] No download button points to a missing asset.
- [x] QR generator works offline and supports SVG/PNG download.
- [x] Password generator uses `crypto.getRandomValues` and never stores or transmits output.
- [x] Image compressor converts, crops, and overlays text locally without uploading images.
- [x] Light/dark themes work and persist.
- [x] Mobile navigation and all interactions are keyboard accessible.
- [x] Repository organization was reviewed as part of the feature.
- [x] Replaced code, routes, styles, and dependencies were removed.
- [x] `docs/architecture.md` and `AGENTS.md` reflect any structural changes.
- [x] `npm run lint` and `npm run build` pass.
- [x] Lighthouse target: SEO 100, Accessibility 95+, Performance 90+.

Verified on 2026-12-15 with `npm run lint`, `npm run test`, `npm run build`, `npm run check:dist`, and Lighthouse. Home, the QR generator, and a project detail page each scored 100 for performance, accessibility, and SEO.

## 12. Risks and mitigations

| Risk | Mitigation |
|---|---|
| Hydration mismatch from browser-only state | Initialize dynamic values in effects, not render |
| GitHub API rate limits | Build-time sync with token; committed fallback |
| Pre-release-only repos show no “latest” | Query the releases list, not `/releases/latest` |
| GitHub Pages serves 404 for unknown nested routes | Pre-render every known route; real 404 page |
| Jekyll hides generated files | Commit `public/.nojekyll` |
| Fonts or images hurt performance | System fallback, self-hosted subsets, no external requests |
| Client-side metadata updates duplicate tags | Reuse existing tags by selector; one JSON-LD script with a fixed id |
| Release asset names contain versions | Sync data on every release/deploy |

## 13. Rollout

Follow the one-commit-per-feature rule in `AGENTS.md`. Use a feature branch and squash-merge each feature into `main`.

1. Add docs and data model.
2. Hide and archive the blog section.
3. Build the layout and pages.
4. Add projects and tools.
5. Add release downloads.
6. Add pre-rendering, metadata, sitemap, robots, and 404.
7. Add tests and CI checks.
8. Verify locally.
9. Deploy through GitHub Actions.
10. Submit sitemaps and request indexing.
11. Update GitHub profile and repository metadata.

## 14. Future work

- Stable latest-release asset aliases in app/extension release workflows.
- A docs index page.
- Optional privacy-friendly analytics.
- Optional custom domain.
- Optional project screenshots with responsive `srcset`.
