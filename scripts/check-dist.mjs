import { readFile, stat } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  getLocale,
  getLocaleFromPath,
  locales,
} from "../src/i18n/locales.js";
import { projects } from "../src/data/projects.js";
import { getPrototypeAssetPath } from "../src/lib/prototypes.js";
import { tools } from "../src/data/tools.js";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const distDir = join(root, "dist");

// One route per locale: home, projects index, each project detail, tools index,
// each tool detail, downloads index, about.
const routesPerLocale =
  5 + projects.length + tools.length;
const expectedPages = routesPerLocale * locales.length;
const expectedAlternates = locales.length + 1;

function fail(message) {
  throw new Error(`dist check failed: ${message}`);
}

function read(relativePath) {
  return readFile(join(distDir, relativePath), "utf8");
}

function extract(html, pattern, label, file) {
  const match = html.match(pattern);
  if (!match) fail(`${file} is missing ${label}`);
  return match[1];
}

const sitemap = await read("sitemap.xml");
const locations = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(
  (match) => match[1],
);

if (locations.length !== expectedPages) {
  fail(`expected ${expectedPages} sitemap URLs, found ${locations.length}`);
}

const sitemapAlternates = [
  ...sitemap.matchAll(/<xhtml:link rel="alternate" hreflang="([^"]+)"/g),
];

if (sitemapAlternates.length !== expectedPages * expectedAlternates) {
  fail(
    `expected ${expectedPages * expectedAlternates} sitemap alternates, found ${sitemapAlternates.length}`,
  );
}

const titles = new Map();
const descriptions = new Map();

for (const location of locations) {
  const { pathname } = new URL(location);
  const relative = pathname === "/" ? "index.html" : `${pathname.slice(1)}index.html`;

  let html;
  try {
    html = await read(relative);
  } catch {
    fail(`no HTML file for ${pathname}`);
  }

  const title = extract(html, /<title>([^<]*)<\/title>/, "title", relative);
  const description = extract(
    html,
    /<meta name="description" content="([^"]*)"/,
    "description",
    relative,
  );
  const canonical = extract(
    html,
    /<link rel="canonical" href="([^"]*)"/,
    "canonical",
    relative,
  );
  const htmlLang = extract(html, /<html lang="([^"]*)"/, "html lang", relative);
  const rootContent = extract(
    html,
    /<div id="root">([\s\S]*?)<\/div>\s*<\/body>/,
    "pre-rendered root content",
    relative,
  );

  const expectedLang = getLocale(getLocaleFromPath(pathname)).htmlLang;

  if (htmlLang !== expectedLang) {
    fail(`${relative} lang ${htmlLang} does not match ${expectedLang}`);
  }

  if (canonical !== location) {
    fail(`${relative} canonical ${canonical} does not match ${location}`);
  }

  const alternateCount = (
    html.match(/<link rel="alternate" hreflang="/g) ?? []
  ).length;

  if (alternateCount !== expectedAlternates) {
    fail(
      `${relative} has ${alternateCount} hreflang links, expected ${expectedAlternates}`,
    );
  }

  if (!html.includes('hreflang="x-default"')) {
    fail(`${relative} is missing the x-default hreflang link`);
  }

  if (rootContent.trim().length < 500) {
    fail(`${relative} has too little pre-rendered content`);
  }

  if (titles.has(title)) fail(`duplicate title in ${relative} and ${titles.get(title)}`);
  if (descriptions.has(description)) {
    fail(`duplicate description in ${relative} and ${descriptions.get(description)}`);
  }
  titles.set(title, relative);
  descriptions.set(description, relative);

  const jsonLd = html.match(
    /<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/,
  );
  if (!jsonLd) fail(`${relative} is missing JSON-LD`);
  JSON.parse(jsonLd[1]);
}

const notFound = await read("404.html");
if (!/<meta name="robots" content="noindex/.test(notFound)) {
  fail("404.html must be noindex");
}
if (!/This page does not exist\./.test(notFound)) {
  fail("404.html is missing the not-found message");
}

const robots = await read("robots.txt");
if (!/Sitemap: https:\/\/johntheprime\.github\.io\/sitemap\.xml/.test(robots)) {
  fail("robots.txt must reference the sitemap");
}

for (const required of ["favicon.svg", "manifest.webmanifest", ".nojekyll"]) {
  try {
    await stat(join(distDir, required));
  } catch {
    fail(`missing ${required}`);
  }
}

for (const project of projects.filter((item) => item.prototype)) {
  const relative = getPrototypeAssetPath(project.slug).replace(/^\//, "");
  let html;
  try {
    html = await read(relative);
  } catch {
    fail(`missing prototype asset for ${project.slug} at ${relative}`);
  }
  if (!/<meta name="robots" content="noindex/.test(html)) {
    fail(`prototype ${relative} must be noindex`);
  }
}

console.log(
  `checked ${locations.length} prerendered pages across ${locales.length} locales, 404.html, sitemap, robots, static assets, and prototypes`,
);
