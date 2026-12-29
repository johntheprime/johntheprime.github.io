import { describe, expect, it } from "vitest";
import { locales } from "../i18n/locales";
import { projects } from "../data/projects";
import { tools } from "../data/tools";
import {
  getNotFoundMetadata,
  getPageMetadata,
  getPrerenderRoutes,
  getStaticPaths,
} from "./seo";

const routeCount = (5 + projects.length + tools.length) * locales.length;

describe("prerender routes", () => {
  const routes = getPrerenderRoutes();

  it("includes every indexable page in every locale", () => {
    expect(routes).toHaveLength(routeCount);
    expect(routes.map((route) => route.path)).toContain("/projects/pocket-weibo/");
    expect(routes.map((route) => route.path)).toContain("/tools/qr-generator/");
    expect(routes.map((route) => route.path)).toContain("/tools/password-generator/");
    expect(routes.map((route) => route.path)).toContain(
      "/tools/image-compressor/",
    );
    expect(routes.map((route) => route.path)).toContain(
      "/zh-Hans/projects/pocket-weibo/",
    );
    expect(routes.map((route) => route.path)).toContain(
      "/fr/tools/password-generator/",
    );
    expect(routes.map((route) => route.path)).toContain(
      "/fr/tools/image-compressor/",
    );
    expect(routes.map((route) => route.path)).toContain("/downloads/");
    expect(routes.map((route) => route.path)).toContain("/de/downloads/");
    expect(routes.map((route) => route.path)).toContain("/es/about/");
  });

  it("covers every base page for every locale", () => {
    const staticPaths = getStaticPaths().sort();

    for (const locale of locales) {
      for (const basePath of staticPaths) {
        const expected =
          locale.prefix && basePath !== "/"
            ? `/${locale.prefix}${basePath}`
            : basePath === "/" && locale.prefix
              ? `/${locale.prefix}/`
              : basePath;

        expect(routes.map((route) => route.path)).toContain(expected);
      }
    }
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

  it("links every locale alternate and x-default", () => {
    for (const route of routes) {
      expect(route.alternates).toHaveLength(locales.length + 1);
      expect(route.alternates.map((alternate) => alternate.hreflang)).toContain(
        route.htmlLang,
      );
      expect(route.alternates.at(-1).hreflang).toBe("x-default");
      expect(route.alternates.at(-1).href).toMatch(
        /^https:\/\/johntheprime\.github\.io\//,
      );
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
    expect(getPageMetadata("/de/projects/pocket-weibo").title).toBe(
      getPageMetadata("/de/projects/pocket-weibo/").title,
    );
  });

  it("returns localized copy and language metadata", () => {
    const metadata = getPageMetadata("/zh-Hant/about/");
    expect(metadata.locale).toBe("zh-Hant");
    expect(metadata.htmlLang).toBe("zh-Hant");
    expect(metadata.ogLocale).toBe("zh_TW");
    expect(metadata.title).toContain("John");
    expect(metadata.alternates).toHaveLength(locales.length + 1);
  });

  it("includes SoftwareSourceCode data on project pages", () => {
    const graph = getPageMetadata("/projects/pocket-weibo/").jsonLd["@graph"];
    expect(graph.some((node) => node["@type"] === "SoftwareSourceCode")).toBe(
      true,
    );
  });

  it("includes WebApplication and FAQPage data on tool pages", () => {
    for (const path of [
      "/tools/qr-generator/",
      "/tools/password-generator/",
      "/tools/image-compressor/",
    ]) {
      const graph = getPageMetadata(path).jsonLd["@graph"];
      const types = graph.map((node) => node["@type"]);
      expect(types).toContain("WebApplication");
      expect(types).toContain("FAQPage");
      expect(types).toContain("BreadcrumbList");
    }
  });

  it("falls back to a localized noindex page for unknown paths", () => {
    const metadata = getPageMetadata("/de/does-not-exist/");
    expect(metadata.robots).toBe("noindex,follow");
    expect(metadata.jsonLd).toBeNull();
    expect(metadata.htmlLang).toBe("de");
    expect(metadata.url).toBe(
      "https://johntheprime.github.io/de/does-not-exist/",
    );
  });

  it("provides a noindex metadata object for the 404 page", () => {
    expect(getNotFoundMetadata().title).toBe("Page not found | John");
    expect(getNotFoundMetadata("fr").htmlLang).toBe("fr");
  });
});
