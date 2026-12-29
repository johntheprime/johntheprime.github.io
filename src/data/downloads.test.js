import { describe, expect, it } from "vitest";
import { projects } from "./projects";
import {
  downloadKinds,
  downloadSections,
  downloads,
  getDownloadByProject,
  getDownloadBySlug,
  getDownloadsBySection,
} from "./downloads";

describe("download catalogue", () => {
  it("uses unique slugs and repositories", () => {
    expect(new Set(downloads.map((item) => item.slug)).size).toBe(
      downloads.length,
    );
    expect(new Set(downloads.map((item) => item.repo)).size).toBe(
      downloads.length,
    );
  });

  it("only uses known kinds and sections", () => {
    for (const download of downloads) {
      expect(downloadKinds).toContain(download.kind);
      expect(downloadSections).toContain(download.section);
    }
  });

  it("links to existing projects when a project slug is set", () => {
    const projectSlugs = new Set(projects.map((project) => project.slug));

    for (const download of downloads) {
      if (download.projectSlug) {
        expect(projectSlugs.has(download.projectSlug)).toBe(true);
      }
    }
  });

  it("keeps project release metadata out of the project catalogue", () => {
    for (const project of projects) {
      expect(project).not.toHaveProperty("releaseRepo");
      expect(project).not.toHaveProperty("releaseKind");
    }
  });

  it("looks up entries by slug, project, and section", () => {
    expect(getDownloadBySlug("pocket-weibo")?.name).toBe("PocketWeibo");
    expect(getDownloadBySlug("missing")).toBeNull();
    expect(getDownloadByProject("youtube-comments")?.repo).toBe(
      "johntheprime/youtube-comments",
    );
    expect(getDownloadByProject("zpython")).toBeNull();
    expect(getDownloadsBySection("installable").map((item) => item.slug)).toEqual([
      "pocket-weibo",
      "pocket-gallery",
      "youtube-comments",
      "juejin-comments",
    ]);
    expect(getDownloadsBySection("developer").map((item) => item.slug)).toEqual([
      "ffmpeg-shared-libs",
    ]);
  });
});
