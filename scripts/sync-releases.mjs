import { readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { dirname, resolve } from "node:path";
import { projects } from "../src/data/projects.js";
import { getAssetKind } from "../src/lib/release-assets.js";

const here = dirname(fileURLToPath(import.meta.url));
const outputPath = resolve(here, "../src/data/releases.json");

const repos = [
  ...new Set(projects.map((project) => project.releaseRepo).filter(Boolean)),
];

const token = process.env.GITHUB_TOKEN;
const headers = {
  Accept: "application/vnd.github+json",
  "User-Agent": "johntheprime-site-release-sync",
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
};

async function readExisting() {
  try {
    return JSON.parse(await readFile(outputPath, "utf8"));
  } catch {
    return {};
  }
}

function selectRelease(releases) {
  const published = releases.filter((release) => !release.draft);
  if (published.length === 0) return null;

  const stable = published.find((release) => !release.prerelease);
  return stable ?? published[0];
}

function normalizeRelease(repo, release) {
  return {
    repo,
    tag: release.tag_name,
    name: release.name || release.tag_name,
    url: release.html_url,
    publishedAt: release.published_at,
    prerelease: Boolean(release.prerelease),
    assets: (release.assets ?? []).map((asset) => ({
      name: asset.name,
      url: asset.browser_download_url,
      size: asset.size,
      kind: getAssetKind(asset.name),
    })),
  };
}

async function fetchRelease(repo) {
  const response = await fetch(
    `https://api.github.com/repos/${repo}/releases?per_page=10`,
    { headers },
  );

  if (!response.ok) {
    throw new Error(`GitHub responded ${response.status} for ${repo}`);
  }

  const releases = await response.json();
  const selected = selectRelease(releases);
  return selected ? normalizeRelease(repo, selected) : null;
}

const previous = await readExisting();
const next = {};

for (const repo of repos) {
  try {
    const release = await fetchRelease(repo);
    if (release) {
      next[repo] = release;
    } else if (previous[repo]) {
      next[repo] = previous[repo];
    }
    console.log(release ? `synced ${repo} → ${release.tag}` : `no release for ${repo}`);
  } catch (error) {
    console.warn(`keeping previous data for ${repo}: ${error.message}`);
    if (previous[repo]) next[repo] = previous[repo];
  }
}

await writeFile(outputPath, `${JSON.stringify(next, null, 2)}\n`);
console.log(`wrote ${Object.keys(next).length} releases to src/data/releases.json`);
