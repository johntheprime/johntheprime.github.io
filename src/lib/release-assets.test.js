import { describe, expect, it } from "vitest";
import {
  getAssetKind,
  getSecondaryAssets,
  pickPrimaryAsset,
} from "./release-assets";

const assets = [
  { name: "SHA256SUMS.txt", kind: getAssetKind("SHA256SUMS.txt") },
  { name: "tool-1.0.crx", kind: getAssetKind("tool-1.0.crx") },
  { name: "tool-1.0.zip", kind: getAssetKind("tool-1.0.zip") },
];

describe("asset classification", () => {
  it("recognizes each supported asset type", () => {
    expect(getAssetKind("app.apk")).toBe("apk");
    expect(getAssetKind("extension.zip")).toBe("zip");
    expect(getAssetKind("extension.crx")).toBe("crx");
    expect(getAssetKind("libs.tar.bz2")).toBe("tarball");
    expect(getAssetKind("libs.tar.gz")).toBe("tarball");
    expect(getAssetKind("SHA256SUMS.txt")).toBe("checksum");
    expect(getAssetKind("notes.txt")).toBe("other");
  });
});

describe("primary asset selection", () => {
  it("prefers the APK for apps", () => {
    const apk = { name: "app.apk", kind: "apk" };
    expect(pickPrimaryAsset([...assets, apk], "app")).toBe(apk);
  });

  it("prefers the ZIP for extensions so it can be loaded unpacked", () => {
    expect(pickPrimaryAsset(assets, "extension")?.name).toBe("tool-1.0.zip");
  });

  it("falls back to CRX when no ZIP exists", () => {
    const crxOnly = assets.filter((asset) => asset.kind !== "zip");
    expect(pickPrimaryAsset(crxOnly, "extension")?.name).toBe("tool-1.0.crx");
  });

  it("returns null when no suitable asset exists", () => {
    expect(pickPrimaryAsset([], "app")).toBeNull();
  });

  it("excludes the primary asset from the secondary list", () => {
    const primary = pickPrimaryAsset(assets, "extension");
    const secondary = getSecondaryAssets(assets, primary);
    expect(secondary).not.toContain(primary);
    expect(secondary.map((asset) => asset.kind)).toEqual(["checksum", "crx"]);
  });
});
