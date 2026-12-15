import releasesData from "../data/releases.json";
import {
  getSecondaryAssets,
  pickPrimaryAsset,
} from "./release-assets";

export function getRelease(repo) {
  if (!repo) return null;
  return releasesData[repo] ?? null;
}

export function getReleaseDetails(project) {
  const release = getRelease(project.releaseRepo);

  if (!release) {
    return { release: null, primary: null, secondary: [] };
  }

  const primary = pickPrimaryAsset(release.assets, project.releaseKind);

  return {
    release,
    primary,
    secondary: getSecondaryAssets(release.assets, primary),
  };
}

export function getDownloadTools(projects) {
  return projects.filter(
    (project) =>
      project.releaseKind === "app" || project.releaseKind === "extension",
  );
}

export function getDeveloperDownloads(projects) {
  return projects.filter((project) => project.releaseKind === "library");
}
