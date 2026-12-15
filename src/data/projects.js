/**
 * Original projects only. Never add a fork.
 *
 * Structural fields live here; all translatable copy lives in the locale
 * dictionaries under `projects.<slug>`.
 */
export const projectCategories = [
  "apps",
  "browserTools",
  "webData",
  "systems",
];

export const projects = [
  {
    slug: "pocket-weibo",
    name: "PocketWeibo",
    repo: "johntheprime/pocket_weibo",
    category: "apps",
    language: "Kotlin",
    languageColor: "#A97BFF",
    stack: ["Kotlin", "Android", "AlarmManager", "Local storage"],
    license: "MIT",
    featured: true,
    status: "active",
    created: "2026-04-12",
    updated: "2026-12-13",
    releaseRepo: "johntheprime/pocket_weibo",
    releaseKind: "app",
  },
  {
    slug: "youtube-comments",
    name: "YouTube Comments Downloader",
    repo: "johntheprime/youtube-comments",
    category: "browserTools",
    language: "JavaScript",
    languageColor: "#F1E05A",
    stack: ["JavaScript", "Chrome Extensions", "Manifest V3", "Shadow DOM"],
    license: null,
    featured: true,
    status: "active",
    created: "2026-11-29",
    updated: "2026-11-29",
    releaseRepo: "johntheprime/youtube-comments",
    releaseKind: "extension",
  },
  {
    slug: "juejin-comments",
    name: "Juejin Comment Exporter",
    repo: "johntheprime/juejin-comments",
    category: "browserTools",
    language: "JavaScript",
    languageColor: "#F1E05A",
    stack: ["JavaScript", "Chrome Extensions", "Manifest V3", "Juejin API"],
    license: null,
    featured: false,
    status: "sourceAvailable",
    created: "2026-11-25",
    updated: "2026-11-25",
    releaseRepo: null,
    releaseKind: "extension",
  },
  {
    slug: "fastapi-notes",
    name: "FastAPI Notes",
    repo: "johntheprime/fastapi-notes",
    category: "webData",
    language: "Python",
    languageColor: "#3572A5",
    stack: ["Python", "FastAPI", "Starlette", "Pydantic"],
    license: "MIT",
    featured: true,
    status: "maintained",
    created: "2021-05-31",
    updated: "2026-04-11",
    releaseRepo: null,
    releaseKind: null,
  },
  {
    slug: "tender-crawler",
    name: "Tender Crawler",
    repo: "johntheprime/tender_crawler",
    category: "webData",
    language: "Rust",
    languageColor: "#DEA584",
    stack: ["Rust", "axum", "MySQL", "Vue 3", "Element Plus"],
    license: null,
    featured: false,
    status: "sourceAvailable",
    created: "2026-03-19",
    updated: "2026-03-19",
    releaseRepo: null,
    releaseKind: null,
  },
  {
    slug: "zpython",
    name: "zpython",
    repo: "johntheprime/zpython",
    category: "systems",
    language: "Zig",
    languageColor: "#EC915C",
    stack: ["Zig", "Interpreters", "Compilers"],
    license: null,
    featured: true,
    status: "inProgress",
    created: "2026-05-10",
    updated: "2026-05-10",
    releaseRepo: null,
    releaseKind: null,
  },
  {
    slug: "ffmpeg-shared-libs",
    name: "FFmpeg Shared Libs",
    repo: "johntheprime/ffmpeg_shared_libs",
    category: "systems",
    language: "Shell",
    languageColor: "#89E051",
    stack: ["Shell", "FFmpeg", "Android NDK", "GitHub Actions"],
    license: "Apache-2.0",
    featured: false,
    status: "maintained",
    created: "2024-08-18",
    updated: "2024-08-18",
    releaseRepo: "johntheprime/ffmpeg_shared_libs",
    releaseKind: "library",
  },
];

export function getProjectBySlug(slug) {
  return projects.find((project) => project.slug === slug);
}

export function getRelatedProjects(project, limit = 2) {
  return projects
    .filter(
      (candidate) =>
        candidate.slug !== project.slug && candidate.category === project.category,
    )
    .slice(0, limit);
}
