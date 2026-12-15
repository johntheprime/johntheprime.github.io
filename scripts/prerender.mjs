import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const distDir = join(root, "dist");
const ssrEntry = join(root, "dist-ssr/entry-server.js");

const template = await readFile(join(distDir, "index.html"), "utf8");
const { render, getNotFoundMetadata, getPrerenderRoutes } = await import(
  pathToFileURL(ssrEntry).href
);

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function serializeJsonLd(jsonLd) {
  return JSON.stringify(jsonLd)
    .replaceAll("<", "\\u003c")
    .replaceAll("\u2028", "\\u2028")
    .replaceAll("\u2029", "\\u2029");
}

function headTags(metadata) {
  const tags = [
    `<meta name="robots" content="${escapeHtml(metadata.robots)}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="John" />`,
    `<meta property="og:locale" content="${escapeHtml(metadata.ogLocale)}" />`,
    ...metadata.ogLocaleAlternates.map(
      (ogLocale) =>
        `<meta property="og:locale:alternate" content="${escapeHtml(ogLocale)}" />`,
    ),
    `<meta property="og:title" content="${escapeHtml(metadata.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(metadata.description)}" />`,
    `<meta property="og:url" content="${escapeHtml(metadata.url)}" />`,
    `<meta name="twitter:card" content="summary" />`,
    `<meta name="twitter:title" content="${escapeHtml(metadata.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(metadata.description)}" />`,
    ...metadata.alternates.map(
      (alternate) =>
        `<link rel="alternate" hreflang="${escapeHtml(alternate.hreflang)}" href="${escapeHtml(alternate.href)}" />`,
    ),
  ];

  if (metadata.jsonLd) {
    tags.push(
      `<script type="application/ld+json" id="page-jsonld">${serializeJsonLd(metadata.jsonLd)}</script>`,
    );
  }

  return tags.join("\n    ");
}

function buildDocument(metadata, body) {
  return template
    .replace(/<html lang="[^"]*"/, `<html lang="${metadata.htmlLang}"`)
    .replace(
      /<title>[\s\S]*?<\/title>/,
      `<title>${escapeHtml(metadata.title)}</title>`,
    )
    .replace(
      /<meta\s+name="description"[^>]*>/,
      `<meta name="description" content="${escapeHtml(metadata.description)}" />`,
    )
    .replace(
      /<link\s+rel="canonical"[^>]*>/,
      `<link rel="canonical" href="${escapeHtml(metadata.url)}" />`,
    )
    .replace("<!--seo-->", headTags(metadata))
    .replace(
      '<div id="root"></div>',
      `<div id="root">${body}</div>`,
    );
}

async function writeRoute(path, html) {
  if (path === "/") {
    await writeFile(join(distDir, "index.html"), html);
    return;
  }

  const target = join(distDir, path.replace(/^\//, ""), "index.html");
  await mkdir(dirname(target), { recursive: true });
  await writeFile(target, html);
}

function sitemapEntry(metadata) {
  const alternates = metadata.alternates
    .map(
      (alternate) =>
        `    <xhtml:link rel="alternate" hreflang="${escapeHtml(alternate.hreflang)}" href="${escapeHtml(alternate.href)}" />`,
    )
    .join("\n");

  return `  <url>\n    <loc>${metadata.url}</loc>\n    <lastmod>${metadata.lastmod}</lastmod>\n    <priority>${metadata.priority.toFixed(1)}</priority>\n${alternates}\n  </url>`;
}

const routes = getPrerenderRoutes();

for (const metadata of routes) {
  const body = render(metadata.path);
  if (!body || body.length < 100) {
    throw new Error(`Prerender produced no content for ${metadata.path}`);
  }
  await writeRoute(metadata.path, buildDocument(metadata, body));
}

const notFound = getNotFoundMetadata();
const notFoundBody = render("/404.html");
await writeFile(
  join(distDir, "404.html"),
  buildDocument(notFound, notFoundBody),
);

const sitemapUrls = routes.map(sitemapEntry).join("\n");

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${sitemapUrls}\n</urlset>\n`;

await writeFile(join(distDir, "sitemap.xml"), sitemap);

console.log(
  `prerendered ${routes.length} routes, 404.html, and localized sitemap.xml`,
);
