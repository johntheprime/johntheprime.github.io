import { describe, expect, it } from "vitest";
import { projects } from "../data/projects";
import {
  getPrototypeAssetPath,
  getPrototypeSourceUrl,
  markPrototypeNoindex,
} from "./prototypes";

describe("prototype helpers", () => {
  it("builds the published asset path", () => {
    expect(getPrototypeAssetPath("pocket-gallery")).toBe(
      "/prototypes/pocket-gallery/index.html",
    );
  });

  it("reads the source file from the public project repository", () => {
    const project = projects.find((item) => item.slug === "pocket-gallery");

    expect(getPrototypeSourceUrl(project)).toBe(
      "https://raw.githubusercontent.com/johntheprime/pocket-gallery/main/docs/ux-prototype.html",
    );
  });

  it("returns no source URL for projects without a prototype", () => {
    expect(getPrototypeSourceUrl({ repo: "johntheprime/zpython" })).toBeNull();
    expect(getPrototypeSourceUrl(null)).toBeNull();
  });

  it("keeps declared prototype paths repo-relative", () => {
    for (const project of projects.filter((item) => item.prototype)) {
      expect(project.prototype).not.toMatch(/^\//);
      expect(project.prototype).toMatch(/\.html$/);
    }
  });

  it("adds noindex to synced prototypes without replacing existing robots meta", () => {
    const html = "<!DOCTYPE html><html><head><title>Demo</title></head></html>";

    expect(markPrototypeNoindex(html)).toContain(
      '<meta name="robots" content="noindex,follow">',
    );
    expect(markPrototypeNoindex('<head data-x="1">')).toContain(
      '<head data-x="1">\n<meta name="robots" content="noindex,follow">',
    );

    const existing = '<head><meta name="robots" content="noindex"></head>';
    expect(markPrototypeNoindex(existing)).toBe(existing);
  });
});
