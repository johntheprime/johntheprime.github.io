import { describe, expect, it } from "vitest";
import { projects } from "../data/projects";
import {
  getDownloadTools,
  getRelease,
  getReleaseDetails,
} from "./releases";

const pocketWeibo = projects.find((project) => project.slug === "pocket-weibo");
const youtube = projects.find(
  (project) => project.slug === "youtube-comments",
);
const juejin = projects.find((project) => project.slug === "juejin-comments");

describe("release lookup", () => {
  it("returns the committed latest release", () => {
    expect(getRelease("johntheprime/pocket_weibo")?.tag).toMatch(/^v3\./);
  });

  it("returns null for repositories without release data", () => {
    expect(getRelease(null)).toBeNull();
    expect(getRelease("johntheprime/does-not-exist")).toBeNull();
  });

  it("selects the APK for an app release", () => {
    const { primary } = getReleaseDetails(pocketWeibo);
    expect(primary?.kind).toBe("apk");
  });

  it("selects the ZIP and exposes the CRX and checksums for an extension", () => {
    const { release, primary, secondary } = getReleaseDetails(youtube);
    expect(release?.prerelease).toBe(true);
    expect(primary?.kind).toBe("zip");
    expect(secondary.map((asset) => asset.kind)).toContain("crx");
    expect(secondary.map((asset) => asset.kind)).toContain("checksum");
  });

  it("handles a source-only extension", () => {
    expect(getReleaseDetails(juejin)).toEqual({
      release: null,
      primary: null,
      secondary: [],
    });
  });
});

describe("download grouping", () => {
  it("groups apps and extensions as installable tools", () => {
    const names = getDownloadTools(projects).map((project) => project.name);
    expect(names).toEqual([
      "PocketWeibo",
      "YouTube Comments Downloader",
      "Juejin Comment Exporter",
    ]);
  });
});
