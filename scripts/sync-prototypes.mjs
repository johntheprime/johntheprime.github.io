import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { projects } from "../src/data/projects.js";
import {
  getPrototypeAssetPath,
  getPrototypeSourceUrl,
  markPrototypeNoindex,
} from "../src/lib/prototypes.js";

const here = dirname(fileURLToPath(import.meta.url));
const publicDir = resolve(here, "../public");

const headers = {
  "User-Agent": "johntheprime-site-prototype-sync",
};

async function readExisting(targetPath) {
  try {
    return await readFile(targetPath, "utf8");
  } catch {
    return null;
  }
}

async function fetchPrototype(url) {
  const response = await fetch(url, { headers });

  if (!response.ok) {
    throw new Error(`GitHub responded ${response.status} for ${url}`);
  }

  const html = await response.text();
  if (!/<html[\s>]/i.test(html)) {
    throw new Error(`response for ${url} is not an HTML document`);
  }

  return markPrototypeNoindex(html);
}

const configured = projects.filter((project) => project.prototype);
let synced = 0;
let kept = 0;

for (const project of configured) {
  const targetPath = resolve(publicDir, `.${getPrototypeAssetPath(project.slug)}`);
  const sourceUrl = getPrototypeSourceUrl(project);

  try {
    const html = await fetchPrototype(sourceUrl);
    await mkdir(dirname(targetPath), { recursive: true });
    await writeFile(targetPath, html);
    synced += 1;
    console.log(`synced ${project.repo}/${project.prototype} → public${getPrototypeAssetPath(project.slug)}`);
  } catch (error) {
    const existing = await readExisting(targetPath);
    if (existing) {
      kept += 1;
      console.warn(
        `keeping existing prototype for ${project.slug}: ${error.message}`,
      );
    } else {
      console.warn(
        `no prototype snapshot for ${project.slug}: ${error.message}`,
      );
    }
  }
}

console.log(
  `synced ${synced} prototype(s), kept ${kept} existing snapshot(s) (${configured.length} configured)`,
);
