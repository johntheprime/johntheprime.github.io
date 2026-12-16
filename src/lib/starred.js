/**
 * Pure helpers for the starred-repositories snapshot.
 *
 * The data is refreshed at build time by `scripts/sync-stars.mjs`, committed
 * to `src/data/starred.json`, and rendered statically on the Projects page.
 */

export const STARRED_LIMIT = 9;

const DEFAULT_LANGUAGE_COLOR = "#8b949e";

export const LANGUAGE_COLORS = {
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  Python: "#3572a5",
  Rust: "#dea584",
  Go: "#00add8",
  Kotlin: "#a97bff",
  Zig: "#ec915c",
  Shell: "#89e051",
  HTML: "#e34c26",
  CSS: "#563d7c",
  SCSS: "#c6538c",
  Vue: "#41b883",
  Svelte: "#ff3e00",
  C: "#555555",
  "C++": "#f34b7d",
  "C#": "#178600",
  Java: "#b07219",
  Swift: "#f05138",
  Ruby: "#701516",
  PHP: "#4f5d95",
  Dart: "#00b4ab",
  Lua: "#000080",
  Haskell: "#5e5086",
  Elixir: "#6e4a7e",
  Scala: "#c22d40",
  "Jupyter Notebook": "#da5b0b",
  MDX: "#fcb32c",
  Astro: "#ff5a03",
  Nix: "#7e7eff",
  Dockerfile: "#384d54",
  Makefile: "#427819",
  "Objective-C": "#438eff",
  Perl: "#0298c3",
  R: "#198ce7",
  TeX: "#3d6117",
};

export function languageColor(language) {
  return LANGUAGE_COLORS[language] ?? DEFAULT_LANGUAGE_COLOR;
}

/** Forks, archived repos, and explicitly excluded repos stay off the site. */
export function isDisplayableStar(repo, excluded = new Set()) {
  if (!repo || repo.fork || repo.archived) return false;
  return !excluded.has(repo.full_name);
}

export function normalizeStarredRepo(repo, starredAt = null) {
  return {
    id: repo.id,
    name: repo.name,
    fullName: repo.full_name,
    url: repo.html_url,
    description: repo.description ?? "",
    language: repo.language ?? null,
    stars: repo.stargazers_count ?? 0,
    topics: Array.isArray(repo.topics) ? repo.topics.slice(0, 4) : [],
    fork: Boolean(repo.fork),
    archived: Boolean(repo.archived),
    starredAt,
  };
}

/** Newest stars first, so the section reflects the current focus. */
export function selectRecentStars(items, limit = STARRED_LIMIT) {
  return [...items]
    .sort((a, b) => {
      const aTime = Date.parse(a.starredAt ?? "") || 0;
      const bTime = Date.parse(b.starredAt ?? "") || 0;
      if (bTime !== aTime) return bTime - aTime;
      return (b.stars ?? 0) - (a.stars ?? 0);
    })
    .slice(0, limit);
}

export function formatStarCount(count, intl = "en-US") {
  const value = Number.isFinite(count) ? count : 0;
  return new Intl.NumberFormat(intl, {
    notation: "compact",
    maximumFractionDigits: 1,
  }).format(value);
}
