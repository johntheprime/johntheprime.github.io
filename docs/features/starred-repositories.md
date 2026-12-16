# Starred Repositories

- **Status:** Implemented
- **Owner:** John (`johntheprime`)
- **Last updated:** 2026-12-16
- **Related:** [`docs/architecture.md`](../architecture.md) · [`AGENTS.md`](../../AGENTS.md)

## 1. Summary

Show the repositories John has starred most recently on GitHub, directly on the
Projects page. The section reflects current focus rather than a hand-maintained
list, and stays static and crawlable at runtime.

- A build-time script snapshots the starred list into `src/data/starred.json`.
- The Projects page renders the newest nine stars as static cards.
- A scheduled workflow refreshes the snapshot, commits it, and triggers deploy.
- The browser never calls the GitHub API.

## 2. Goals and non-goals

Goals:

- Reflect recent attention without manual editing.
- Keep every card in the pre-rendered HTML for search and no-JavaScript readers.
- Respect locale copy, date formatting, and compact star counts.
- Avoid per-visitor API limits and third-party scripts.

Non-goals:

- A complete mirror of every starred repository.
- A dedicated route or sitemap entry.
- Live in-browser updates.
- Listing forks, archived repositories, or this website.

## 3. Data contract

`src/data/starred.json` is an array of normalized entries:

| Field | Type | Notes |
|---|---|---|
| `id` | number | GitHub repository ID; used as the React key |
| `name` | string | Repository name |
| `fullName` | string | `owner/name`; also the fallback when a description is missing |
| `url` | string | GitHub HTML URL |
| `description` | string | Empty string when GitHub has none |
| `language` | string \| null | Primary language |
| `stars` | number | Stargazer count |
| `topics` | string[] | Up to four topics |
| `fork` | boolean | Always `false` in the snapshot |
| `archived` | boolean | Always `false` in the snapshot |
| `starredAt` | string \| null | ISO timestamp from the starred API |

Rules:

- Sort by `starredAt` descending, then by `stars` for ties.
- Keep nine entries (`STARRED_LIMIT` in `src/lib/starred.js`).
- Exclude forks, archived repositories, and `johntheprime/johntheprime.github.io`.
- Keep the committed snapshot when the API fails.

## 4. Refresh flow

```mermaid
flowchart LR
  Schedule[Daily schedule] --> Sync[scripts/sync-stars.mjs]
  API[GitHub Starred API] --> Sync
  Sync --> JSON[src/data/starred.json]
  JSON --> Commit[Commit to main]
  Commit --> Deploy[deploy.yml]
  Deploy --> Build[Vite + prerender]
  Build --> Cards[Static starred cards]
```

Commands:

```bash
npm run sync:stars
```

- `.github/workflows/sync-stars.yml` runs daily and on demand. It commits only
  when `src/data/starred.json` changed, using the message
  `starred: refresh recent GitHub stars`.
- Pushes made with `GITHUB_TOKEN` do not trigger `push` workflows, so the job
  dispatches `deploy.yml` with `gh workflow run` after a successful commit.
- `.github/workflows/deploy.yml` also runs the sync before building, so a manual
  deploy never ships stale stars.
- `GITHUB_TOKEN` is used in CI to avoid low rate limits. Anonymous requests work
  locally.

## 5. UI

The section is appended to the Projects page after the curated categories.

- Section head: localized eyebrow, title, lede, and a “Browse all stars” link to
  `https://github.com/johntheprime?tab=stars`.
- Each card shows language and its color dot, compact star count, repository
  name, description clamped to three lines, the date starred, and a GitHub link.
- The section is omitted entirely when the snapshot is empty.
- Names link directly to GitHub and open in a new tab with
  `rel="noopener noreferrer"`.

Layout:

- Three columns above 980px, two columns down to 720px, one column below.
- Cards stretch to equal height; the footer stays aligned at the bottom.

## 6. Localization

Copy lives in every locale dictionary, never in the component:

| Key | Purpose |
|---|---|
| `projectsPage.starredEyebrow` | Section eyebrow |
| `projectsPage.starredTitle` | Section heading |
| `projectsPage.starredLede` | Section explanation |
| `projectsPage.starredBrowse` | Link to the full starred list |
| `ui.starredOn` | `Starred {date}` label |
| `ui.starsLabel` | Accessible `{count} stars` label |

- Dates use `formatDate(value, locale.intl)`.
- Counts use `formatStarCount(value, locale.intl)` with compact notation.
- `starsLabel` is the screen-reader label; the visible card shows a star glyph
  and the compact number.
- Chinese card labels stay on one line through the shared `:lang(zh)`
  `keep-all` rule; descriptions keep normal CJK line breaking.

## 7. Accessibility

- The star count exposes a localized `aria-label` instead of relying on the
  glyph.
- Repository links carry a localized “on GitHub (opens in a new tab)” label.
- `<time dateTime>` carries the full ISO timestamp while the visible text is
  localized.
- Cards are ordinary articles with heading links, so they work without pointer
  input.

## 8. Tests

`src/lib/starred.test.js` covers:

- Language color lookup and fallback.
- Fork, archived, excluded, and missing-input filtering.
- Normalization and topic trimming.
- Sorting by recency, tie-breaking, limits, and input immutability.
- Compact count formatting and invalid input.

Locale parity is enforced by `src/i18n/i18n.test.js`.

## 9. Files

| File | Role |
|---|---|
| `scripts/sync-stars.mjs` | Fetch, filter, normalize, and write the snapshot |
| `src/lib/starred.js` | Pure helpers, limits, colors, sorting, formatting |
| `src/data/starred.json` | Committed snapshot read at build time |
| `src/components/StarredCard.jsx` | Card markup and localized labels |
| `src/pages/Projects.jsx` | Section placement and empty-state guard |
| `src/styles/pages.css` | Grid, card, and responsive styles |
| `.github/workflows/sync-stars.yml` | Scheduled refresh and commit |
| `.github/workflows/deploy.yml` | Sync before build |
| `src/lib/starred.test.js` | Unit tests |

## 10. Future work

- Include topics as small pills if the card needs more context.
- Add an optional `STARRED_LIMIT` override for local previews.
- Surface a “refreshed on” date in development builds to make stale snapshots
  obvious.
