import { describe, expect, it } from "vitest";
import { getDownloadBySlug } from "../data/downloads";
import { getRelease, getReleaseDetails } from "./releases";

const pocketWeibo = getDownloadBySlug("pocket-weibo");
const youtube = getDownloadBySlug("youtube-comments");
const juejin = getDownloadBySlug("juejin-comments");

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

  it("handles a download without a packaged release", () => {
    const {release, primary, secondary} = getReleaseDetails(juejin);
    expect(release?.tag).toBe("v2.3");
    expect(release?.prerelease).toBe(false);
    expect(primary?.kind).toBe("zip");
    expect(secondary).toHaveLength(1);
    expect(secondary[0]?.kind).toBe("crx");
  });

  it("does not depend on the project catalogue", () => {
    const standalone = {
      slug: "standalone",
      name: "Standalone",
      repo: "johntheprime/pocket_weibo",
      kind: "app",
    };

    expect(getReleaseDetails(standalone).primary?.kind).toBe("apk");
  });
});
