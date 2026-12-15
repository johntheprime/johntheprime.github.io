export const ASSET_LABELS = {
  apk: "Android APK",
  zip: "Extension ZIP",
  crx: "Chrome package",
  checksum: "SHA-256 checksums",
  tarball: "Source tarball",
  other: "Download",
};

export function getAssetKind(name) {
  const lower = name.toLowerCase();

  if (lower.endsWith(".apk")) return "apk";
  if (lower.endsWith(".crx")) return "crx";
  if (lower.endsWith(".zip")) return "zip";
  if (lower.endsWith(".tar.bz2") || lower.endsWith(".tbz2")) return "tarball";
  if (lower.endsWith(".tar.gz") || lower.endsWith(".tgz")) return "tarball";
  if (lower.includes("sha256") || lower.endsWith(".sha256")) return "checksum";
  return "other";
}

export function pickPrimaryAsset(assets, releaseKind) {
  const preferredKinds = {
    app: ["apk"],
    extension: ["zip", "crx"],
    library: ["tarball", "zip"],
  };

  const order = preferredKinds[releaseKind] ?? ["tarball", "zip", "apk"];

  for (const kind of order) {
    const match = assets.find((asset) => asset.kind === kind);
    if (match) return match;
  }

  return null;
}

export function getSecondaryAssets(assets, primary) {
  return assets.filter(
    (asset) => asset !== primary && asset.kind !== "other",
  );
}
