import { readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  STARRED_LIMIT,
  isDisplayableStar,
  normalizeStarredRepo,
  selectRecentStars,
} from "../src/lib/starred.js";

const here = dirname(fileURLToPath(import.meta.url));
const outputPath = resolve(here, "../src/data/starred.json");

const USERNAME = "johntheprime";
const LIMIT = Number(process.env.STARRED_LIMIT ?? STARRED_LIMIT);
const EXCLUDED = new Set([`${USERNAME}/johntheprime.github.io`]);

const token = process.env.GITHUB_TOKEN;
const headers = {
  Accept: "application/vnd.github.star+json",
  "User-Agent": "johntheprime-site-star-sync",
  ...(token ? { Authorization: `Bearer ${token}` } : {}),
};

async function readExisting() {
  try {
    return JSON.parse(await readFile(outputPath, "utf8"));
  } catch {
    return [];
  }
}

async function fetchStarred() {
  const response = await fetch(
    `https://api.github.com/users/${USERNAME}/starred?per_page=100&sort=created&direction=desc`,
    { headers },
  );

  if (!response.ok) {
    throw new Error(`GitHub responded ${response.status} for starred repos`);
  }

  return response.json();
}

const previous = await readExisting();

try {
  const starred = await fetchStarred();
  const recent = selectRecentStars(
    starred
      .filter((entry) => isDisplayableStar(entry.repo, EXCLUDED))
      .map((entry) => normalizeStarredRepo(entry.repo, entry.starred_at)),
    LIMIT,
  );

  await writeFile(outputPath, `${JSON.stringify(recent, null, 2)}\n`);
  console.log(
    `wrote ${recent.length} starred repositories to src/data/starred.json`,
  );
} catch (error) {
  console.warn(
    `keeping the existing starred snapshot (${previous.length} repos): ${error.message}`,
  );
}
