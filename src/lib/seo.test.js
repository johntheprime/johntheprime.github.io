import { describe, expect, it } from "vitest";
import {
  getNotFoundMetadata,
  getPageMetadata,
  getPrerenderRoutes,
} from "./seo";

describe("prerender routes", () => {
  const routes = getPrerenderRoutes();

  it("includes every indexable page", () => {
    expect(routes).toHaveLength(13);
    expect(routes.map((route) => route.path)).toContain("/projects/pocket-weibo/");
    expect(routes.map((route) => route.path)).toContain("/tools/qr-generator/");
    expect(routes.map((route) => route.path)).toContain("/tools/password-generator/");
  });

  it("uses unique titles and descriptions", () => {
    const titles = new Set(routes.map((route) => route.title));
    const descriptions = new Set(routes.map((route) => route.description));
    expect(titles.size).toBe(routes.length);
    expect(descriptions.size).toBe(routes.length);
  });

  it("uses absolute canonical URLs with trailing slashes", () => {
    for (const route of routes) {
      expect(route.url).toMatch(/^https:\/\/johntheprime\.github\.io\//);
      expect(route.url.endsWith("/")).toBe(true);
      expect(route.url.endsWith(route.path)).toBe(true);
    }
  });

  it("marks every indexable route as indexable", () => {
    for (const route of routes) {
      expect(route.robots).toBe("index,follow");
    }
  });
});

describe("page metadata", () => {
  it("resolves paths with or without a trailing slash", () => {
    expect(getPageMetadata("/projects/pocket-weibo").title).toBe(
      getPageMetadata("/projects/pocket-weibo/").title,
    );
  });

  it("includes SoftwareSourceCode data on project pages", () => {
    const graph = getPageMetadata("/projects/pocket-weibo/").jsonLd["@graph"];
    expect(graph.some((node) => node["@type"] === "SoftwareSourceCode")).toBe(
      true,
    );
  });

  it("includes WebApplication and FAQPage data on tool pages", () => {
    const graph = getPageMetadata("/tools/qr-generator/").jsonLd["@graph"];
    const types = graph.map((node) => node["@type"]);
    expect(types).toContain("WebApplication");
    expect(types).toContain("FAQPage");
    expect(types).toContain("BreadcrumbList");
  });

  it("falls back to a noindex page for unknown paths", () => {
    const metadata = getPageMetadata("/does-not-exist/");
    expect(metadata.robots).toBe("noindex,follow");
    expect(metadata.jsonLd).toBeNull();
  });

  it("provides a noindex metadata object for the 404 page", () => {
    expect(getNotFoundMetadata().title).toBe("Page not found | John");
  });
});
