import releasesData from "../data/releases.json";
import {
  getSecondaryAssets,
  pickPrimaryAsset,
} from "./release-assets";

export function getRelease(repo) {
  if (!repo) return null;
  return releasesData[repo] ?? null;
}

/**
 * Resolves the release metadata for one entry from `src/data/downloads.js`.
 * The download supplies the repository and artifact kind; the release data
 * supplies the assets. Nothing here reads the project catalogue.
 */
export function getReleaseDetails(download) {
  const release = getRelease(download?.repo);

  if (!release) {
    return { release: null, primary: null, secondary: [] };
  }

  const primary = pickPrimaryAsset(release.assets, download.kind);

  return {
    release,
    primary,
    secondary: getSecondaryAssets(release.assets, primary),
  };
}
