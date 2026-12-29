import { describe, expect, it } from "vitest";
import {
  getAssetArch,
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

describe("APK architecture extraction", () => {
  it("extracts arm64-v8a from full pocket-gallery asset name", () => {
    expect(getAssetArch("pocket-gallery-1.35.0-arm64-v8a.apk")).toBe(
      "arm64-v8a",
    );
  });

  it("extracts x86_64 from full pocket-gallery asset name", () => {
    expect(getAssetArch("pocket-gallery-1.35.0-x86_64.apk")).toBe(
      "x86_64",
    );
  });

  it("extracts armeabi-v7a from full pocket-gallery asset name", () => {
    expect(getAssetArch("pocket-gallery-1.35.0-armeabi-v7a.apk")).toBe(
      "armeabi-v7a",
    );
  });

  it("extracts x86 from full pocket-gallery asset name", () => {
    expect(getAssetArch("pocket-gallery-1.35.0-x86.apk")).toBe("x86");
  });

  it("returns null for non-APK names", () => {
    expect(getAssetArch("tool.zip")).toBeNull();
    expect(getAssetArch("tool.crx")).toBeNull();
    expect(getAssetArch("SHA256SUMS.txt")).toBeNull();
  });

  it("returns null when no known arch is present", () => {
    expect(getAssetArch("app.apk")).toBeNull();
    expect(getAssetArch("pocket-gallery-1.35.0-unknown.apk")).toBeNull();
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
