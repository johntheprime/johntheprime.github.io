# Multilingual Site

- **Status:** Implemented
- **Owner:** John (`johntheprime`)
- **Last updated:** 2026-12-15
- **Related:** [`docs/architecture.md`](../architecture.md) · [`AGENTS.md`](../../AGENTS.md)

## 1. Summary

Serve the whole portfolio — every indexable page and the pre-rendered HTML — in
seven languages without giving up clean URLs, static hosting, or crawlability.

- **English** stays the default and lives at the unprefixed URL.
- **Simplified Chinese, Traditional Chinese, French, Italian, German, and
  Spanish** are served from `/<locale>/...`.
- Every locale gets its own metadata, canonical URL, hreflang alternates, and
  sitemap entry.
- Copy is written to read naturally in each language, not translated word for
  word.

## 2. Locales

| Code | Prefix | HTML lang | Open Graph locale | Endonym |
|---|---|---|---|---|
| `en` | — | `en` | `en_US` | English |
| `zh-Hans` | `/zh-Hans/` | `zh-Hans` | `zh_CN` | 简体中文 |
| `zh-Hant` | `/zh-Hant/` | `zh-Hant` | `zh_TW` | 繁體中文 |
| `fr` | `/fr/` | `fr` | `fr_FR` | Français |
| `it` | `/it/` | `it` | `it_IT` | Italiano |
| `de` | `/de/` | `de` | `de_DE` | Deutsch |
| `es` | `/es/` | `es` | `es_ES` | Español |

The language switcher always shows the endonym, whatever locale is active, so
people can pick the language they read from the list itself.

## 3. Routes

The 15 base pages are generated once per locale:

| Base page | English | Localized |
|---|---|---|
| Home | `/` | `/<locale>/` |
| Projects | `/projects/` | `/<locale>/projects/` |
| Project detail (×7) | `/projects/<slug>/` | `/<locale>/projects/<slug>/` |
| Tools | `/tools/` | `/<locale>/tools/` |
| QR generator | `/tools/qr-generator/` | `/<locale>/tools/qr-generator/` |
| Password generator | `/tools/password-generator/` | `/<locale>/tools/password-generator/` |
| Image compressor | `/tools/image-compressor/` | `/<locale>/tools/image-compressor/` |
| Downloads | `/downloads/` | `/<locale>/downloads/` |
| About | `/about/` | `/<locale>/about/` |

5 fixed routes per locale plus one per project and one per tool, giving (5 + 9 + 3) × 7 = **119 indexable routes** for the current data. Unknown prefixed paths render a localized
not-found page with `noindex`.

## 4. Architecture

```text
src/i18n/
  locales.js           Locale registry, path helpers, hreflang alternates
  index.js             Dictionary lookup, interpolation, localized data helpers
  locale-context.js    React context + useLocale()
  LocaleProvider.jsx   Derives locale/content from the current path
  i18n.test.js         Structural parity + path helper tests
  content/
    en.js              Canonical schema and English source copy
    zh-Hans.js
    zh-Hant.js
    fr.js
    it.js
    de.js
    es.js
```

### Structural data vs. copy

- `src/data/` holds structure only: slugs, repos, categories, status keys,
  stacks, languages, licenses, and dates.
- `src/i18n/content/<locale>.js` holds all human-readable copy, keyed by slug or
  structural key.
- `localizeProject` and `localizeTool` merge the two at render time.
- Categories (`apps`, `browserTools`, `webData`, `systems`) and statuses
  (`active`, `maintained`, `sourceAvailable`, `inProgress`) are keys localized
  through `ui.categories` and `ui.statuses`.

### Runtime

`LocaleProvider` reads the pathname, resolves the locale, and exposes
`locale`, `content`, `path()`, and `switchPath()` through `useLocale()`.
Components never hard-code translated strings or build localized links by hand.

Non-English project descriptions use two natural paragraphs instead of mirroring
all three English paragraphs, so they stay idiomatic.

## 5. Maintaining parity

`src/i18n/i18n.test.js` walks the English dictionary and asserts that every
locale:

- has the same keys and value types,
- keeps every string non-empty,
- uses the same interpolation placeholders,
- keeps collection sizes aligned (FAQ counts, highlight counts, and so on),
- covers every project and tool slug.

A missing translation, a renamed key, or a dropped placeholder fails
`npm run test`. English copy changes must update every locale in the same
commit.

## 6. SEO

Each localized route gets:

- Unique localized title and description.
- Canonical URL with a trailing slash.
- Correct `html lang` and `og:locale`, plus `og:locale:alternate`.
- hreflang links for all seven locales and `x-default` (pointing at English).
- Localized JSON-LD.
- A sitemap entry with `xhtml:link` alternates.

`scripts/prerender.mjs` injects the localized head into each nested
`index.html` and writes the sitemap. `scripts/check-dist.mjs` verifies all 105
pages, their language, canonical URLs, eight hreflang links, and static assets.

## 7. Generated messages

Logic that can fail returns stable codes instead of English strings:

- QR validation returns `{ code: "empty" }` or
  `{ code: "tooLong", params: { bytes, level, max } }`.
- Password generation throws errors with `code: "noCharacterSet"` or
  `"noCrypto"`.
- Image validation returns `{ code: "unsupported" }` or
  `{ code: "tooLarge", params: { limit } }`; file read and encode failures
  localize `image.errors.decode` and `image.errors.encode`.
- Password strength returns a key (`weak`, `fair`, `strong`, `veryStrong`).

Components translate these with the active locale dictionary, so the same logic
serves every language.

## 8. Verification

```bash
npm run lint
npm run test
npm run build
npm run check:dist
```

`check:dist` is the multilingual safety net: it fails if a locale is missing a
page, if a title or description repeats across locales, if `html lang` or a
canonical URL is wrong, or if the hreflang set is incomplete.
