/**
 * Authoritative list of distributables shown on the Downloads page and on
 * project detail pages.
 *
 * Release metadata (tags, assets, sizes) comes from the generated
 * `releases.json`, keyed by `repo`. Download entries do not depend on a
 * project existing; `projectSlug` is the optional link back to a case study.
 * Translatable page copy lives in the locale dictionaries.
 */
export const downloadSections = ["installable", "developer"];

export const downloadKinds = ["app", "extension", "library"];

export const downloads = [
  {
    slug: "pocket-weibo",
    projectSlug: "pocket-weibo",
    name: "PocketWeibo",
    repo: "johntheprime/pocket_weibo",
    kind: "app",
    section: "installable",
  },
  {
    slug: "pocket-gallery",
    projectSlug: "pocket-gallery",
    name: "Pocket Gallery",
    repo: "johntheprime/pocket-gallery",
    kind: "app",
    section: "installable",
  },
  {
    slug: "youtube-comments",
    projectSlug: "youtube-comments",
    name: "YouTube Comments Downloader",
    repo: "johntheprime/youtube-comments",
    kind: "extension",
    section: "installable",
  },
  {
    slug: "juejin-comments",
    projectSlug: "juejin-comments",
    name: "Juejin Comment Exporter",
    repo: "johntheprime/juejin-comments",
    kind: "extension",
    section: "installable",
  },
  {
    slug: "ffmpeg-shared-libs",
    projectSlug: "ffmpeg-shared-libs",
    name: "FFmpeg Shared Libs",
    repo: "johntheprime/ffmpeg_shared_libs",
    kind: "library",
    section: "developer",
  },
];

export function getDownloadBySlug(slug) {
  return downloads.find((download) => download.slug === slug) ?? null;
}

export function getDownloadByProject(projectSlug) {
  return (
    downloads.find((download) => download.projectSlug === projectSlug) ?? null
  );
}

export function getDownloadsBySection(section) {
  return downloads.filter((download) => download.section === section);
}
