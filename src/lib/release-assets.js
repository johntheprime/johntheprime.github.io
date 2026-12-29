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

const APK_ARCHS = new Set(["arm64-v8a", "armeabi-v7a", "x86", "x86_64"]);

export function getAssetArch(name) {
  if (!name || !name.toLowerCase().endsWith(".apk")) return null;

  const base = name.slice(0, -4);
  for (const arch of APK_ARCHS) {
    if (base.endsWith(`-${arch}`)) return arch;
  }
  return null;
}

export function pickPrimaryAsset(assets, kind) {
  const preferredKinds = {
    app: ["apk"],
    extension: ["zip", "crx"],
    library: ["tarball", "zip"],
  };

  const order = preferredKinds[kind] ?? ["tarball", "zip", "apk"];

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
