import { describe, expect, it } from "vitest";
import {
  STARRED_LIMIT,
  formatStarCount,
  isDisplayableStar,
  languageColor,
  normalizeStarredRepo,
  selectRecentStars,
} from "./starred";

function repo(overrides = {}) {
  return {
    id: 1,
    name: "demo",
    full_name: "owner/demo",
    html_url: "https://github.com/owner/demo",
    description: "A demo repository",
    language: "JavaScript",
    stargazers_count: 42,
    topics: ["one", "two", "three", "four", "five"],
    fork: false,
    archived: false,
    ...overrides,
  };
}

describe("languageColor", () => {
  it("returns the GitHub color for a known language", () => {
    expect(languageColor("TypeScript")).toBe("#3178c6");
  });

  it("falls back for unknown and missing languages", () => {
    expect(languageColor("Brainfuck")).toBe("#8b949e");
    expect(languageColor(null)).toBe("#8b949e");
  });
});

describe("isDisplayableStar", () => {
  it("keeps original, active repositories", () => {
    expect(isDisplayableStar(repo())).toBe(true);
  });

  it("hides forks, archived repositories, and excluded repos", () => {
    expect(isDisplayableStar(repo({ fork: true }))).toBe(false);
    expect(isDisplayableStar(repo({ archived: true }))).toBe(false);
    expect(
      isDisplayableStar(repo({ full_name: "johntheprime/site" }), new Set([
        "johntheprime/site",
      ])),
    ).toBe(false);
  });

  it("rejects missing input", () => {
    expect(isDisplayableStar(null)).toBe(false);
  });
});

describe("normalizeStarredRepo", () => {
  it("maps GitHub fields to the snapshot shape", () => {
    expect(normalizeStarredRepo(repo({ topics: ["a", "b", "c", "d", "e"] }), "2026-12-01T00:00:00Z")).toEqual({
      id: 1,
      name: "demo",
      fullName: "owner/demo",
      url: "https://github.com/owner/demo",
      description: "A demo repository",
      language: "JavaScript",
      stars: 42,
      topics: ["a", "b", "c", "d"],
      fork: false,
      archived: false,
      starredAt: "2026-12-01T00:00:00Z",
    });
  });

  it("uses safe defaults for missing fields", () => {
    const normalized = normalizeStarredRepo(
      repo({ description: null, language: null, stargazers_count: null, topics: null }),
      null,
    );

    expect(normalized.description).toBe("");
    expect(normalized.language).toBeNull();
    expect(normalized.stars).toBe(0);
    expect(normalized.topics).toEqual([]);
    expect(normalized.starredAt).toBeNull();
  });
});

describe("selectRecentStars", () => {
  const stars = [
    { name: "old", starredAt: "2026-01-01T00:00:00Z", stars: 1 },
    { name: "newest", starredAt: "2026-12-01T00:00:00Z", stars: 5 },
    { name: "middle", starredAt: "2026-06-01T00:00:00Z", stars: 9 },
  ];

  it("orders by most recently starred first", () => {
    expect(selectRecentStars(stars).map((item) => item.name)).toEqual([
      "newest",
      "middle",
      "old",
    ]);
  });

  it("does not mutate the input", () => {
    const input = [...stars];
    selectRecentStars(input);
    expect(input).toEqual(stars);
  });

  it("breaks ties by star count", () => {
    const tied = [
      { name: "fewer", starredAt: "2026-12-01T00:00:00Z", stars: 1 },
      { name: "more", starredAt: "2026-12-01T00:00:00Z", stars: 10 },
    ];

    expect(selectRecentStars(tied).map((item) => item.name)).toEqual([
      "more",
      "fewer",
    ]);
  });

  it("trims to the requested limit and handles missing dates", () => {
    expect(selectRecentStars(stars, 2)).toHaveLength(2);
    expect(selectRecentStars([{ name: "no-date" }])).toHaveLength(1);
    expect(selectRecentStars(stars)).toHaveLength(stars.length);
    expect(STARRED_LIMIT).toBe(9);
  });
});

describe("formatStarCount", () => {
  it("formats counts compactly per locale", () => {
    expect(formatStarCount(14112, "en-US")).toBe("14.1K");
    expect(formatStarCount(42, "en-US")).toBe("42");
  });

  it("handles invalid input", () => {
    expect(formatStarCount(Number.NaN, "en-US")).toBe("0");
    expect(formatStarCount(null, "en-US")).toBe("0");
  });
});
