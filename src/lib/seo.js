import { downloads } from "../data/downloads";
import { projects } from "../data/projects";
import { site } from "../data/site";
import { tools } from "../data/tools";
import { getContent, localizeProject, localizeTool } from "../i18n";
import {
  DEFAULT_LOCALE,
  getAlternateLinks,
  getLocale,
  getLocaleFromPath,
  localizePath,
  locales,
  normalizePath,
  stripLocalePrefix,
} from "../i18n/locales";
import {
  breadcrumbNode,
  buildGraph,
  collectionPageNode,
  faqPageNode,
  personNode,
  profilePageNode,
  softwareNode,
  webApplicationNode,
  websiteNode,
} from "./structured-data";

export { normalizePath };

export const SITE_URL = site.url;

export function absoluteUrl(path) {
  return `${SITE_URL}${normalizePath(path)}`;
}

function truncate(text, max = 158) {
  if (text.length <= max) return text;
  const slice = text.slice(0, max);
  const lastSpace = slice.lastIndexOf(" ");
  const cut = lastSpace > 0 ? slice.slice(0, lastSpace) : slice;
  return `${cut.replace(/[.,;:。，；：]$/, "")}…`;
}

function stripFinalPunctuation(text) {
  return text.replace(/[.。．!！?？]+$/u, "");
}

function alternatesFor(basePath) {
  return getAlternateLinks(basePath).map((link) => ({
    hreflang: link.hreflang,
    href: absoluteUrl(link.href),
  }));
}

function pageMetadata({
  locale,
  basePath,
  title,
  description,
  priority = 0.6,
  lastmod = site.lastUpdated,
  jsonLd = null,
  robots = "index,follow",
}) {
  const path = localizePath(basePath, locale.code);

  return {
    path,
    basePath,
    url: absoluteUrl(path),
    locale: locale.code,
    htmlLang: locale.htmlLang,
    ogLocale: locale.ogLocale,
    ogLocaleAlternates: locales
      .filter((candidate) => candidate.code !== locale.code)
      .map((candidate) => candidate.ogLocale),
    alternates: alternatesFor(basePath),
    title,
    description,
    robots,
    priority,
    lastmod,
    jsonLd,
  };
}

function buildLocaleRoutes(locale) {
  const content = getContent(locale.code);
  const p = (path) => localizePath(path, locale.code);
  const baseNodes = [personNode(content, locale), websiteNode(content, locale)];

  const home = pageMetadata({
    locale,
    basePath: "/",
    title: content.seo.home.title,
    description: content.seo.home.description,
    priority: 1,
    jsonLd: buildGraph(baseNodes),
  });

  const projectsPath = p("/projects/");
  const projectsRoute = pageMetadata({
    locale,
    basePath: "/projects/",
    title: content.seo.projects.title,
    description: content.seo.projects.description,
    priority: 0.9,
    jsonLd: buildGraph([
      ...baseNodes,
      collectionPageNode(
        projectsPath,
        content.projectsPage.eyebrow,
        content.projectsPage.lede,
        projects.map((project) => ({
          name: project.name,
          path: p(`/projects/${project.slug}/`),
        })),
      ),
      breadcrumbNode(absoluteUrl(projectsPath), [
        { name: content.nav.home, path: p("/") },
        { name: content.nav.projects, path: projectsPath },
      ]),
    ]),
  });

  const projectRoutes = projects.map((project) => {
    const copy = content.projects[project.slug];
    const localized = localizeProject(project, content);
    const basePath = `/projects/${project.slug}/`;
    const path = p(basePath);

    return pageMetadata({
      locale,
      basePath,
      title: `${project.name} — ${stripFinalPunctuation(copy.tagline)} | ${site.name}`,
      description: truncate(copy.summary),
      priority: project.featured ? 0.8 : 0.7,
      lastmod: project.updated,
      jsonLd: buildGraph([
        ...baseNodes,
        softwareNode(localized, path),
        breadcrumbNode(absoluteUrl(path), [
          { name: content.nav.home, path: p("/") },
          { name: content.nav.projects, path: projectsPath },
          { name: project.name, path },
        ]),
      ]),
    });
  });

  const toolsPath = p("/tools/");
  const toolsRoute = pageMetadata({
    locale,
    basePath: "/tools/",
    title: content.seo.tools.title,
    description: content.seo.tools.description,
    priority: 0.9,
    jsonLd: buildGraph([
      ...baseNodes,
      collectionPageNode(
        toolsPath,
        content.toolsPage.eyebrow,
        content.toolsPage.lede,
        tools.map((tool) => ({
          name: content.tools[tool.slug].name,
          path: p(tool.path),
        })),
      ),
      breadcrumbNode(absoluteUrl(toolsPath), [
        { name: content.nav.home, path: p("/") },
        { name: content.nav.tools, path: toolsPath },
      ]),
    ]),
  });

  const toolRoutes = tools.map((tool) => {
    const localized = localizeTool(tool, content);
    const basePath = normalizePath(tool.path);
    const path = p(basePath);

    return pageMetadata({
      locale,
      basePath,
      title: localized.seoTitle,
      description: localized.description,
      priority: 0.7,
      jsonLd: buildGraph([
        ...baseNodes,
        webApplicationNode(localized, path),
        faqPageNode(localized, path),
        breadcrumbNode(absoluteUrl(path), [
          { name: content.nav.home, path: p("/") },
          { name: content.nav.tools, path: toolsPath },
          { name: localized.name, path },
        ]),
      ]),
    });
  });

  const downloadsPath = p("/downloads/");
  const downloadsRoute = pageMetadata({
    locale,
    basePath: "/downloads/",
    title: content.seo.downloads.title,
    description: content.seo.downloads.description,
    priority: 0.8,
    jsonLd: buildGraph([
      ...baseNodes,
      collectionPageNode(
        downloadsPath,
        content.downloadsPage.eyebrow,
        content.downloadsPage.lede,
        downloads.map((download) => ({
          name: download.name,
          path: download.projectSlug
            ? p(`/projects/${download.projectSlug}/`)
            : downloadsPath,
        })),
      ),
      breadcrumbNode(absoluteUrl(downloadsPath), [
        { name: content.nav.home, path: p("/") },
        { name: content.nav.downloads, path: downloadsPath },
      ]),
    ]),
  });

  const aboutPath = p("/about/");
  const aboutRoute = pageMetadata({
    locale,
    basePath: "/about/",
    title: content.seo.about.title,
    description: content.seo.about.description,
    priority: 0.6,
    jsonLd: buildGraph([
      ...baseNodes,
      profilePageNode(
        aboutPath,
        content.ui.aboutJohn,
        content.aboutPage.lede,
      ),
      breadcrumbNode(absoluteUrl(aboutPath), [
        { name: content.nav.home, path: p("/") },
        { name: content.nav.about, path: aboutPath },
      ]),
    ]),
  });

  return [
    home,
    projectsRoute,
    ...projectRoutes,
    toolsRoute,
    ...toolRoutes,
    downloadsRoute,
    aboutRoute,
  ];
}

function buildNotFoundMetadata(localeCode = DEFAULT_LOCALE, pathname) {
  const locale = getLocale(localeCode);
  const content = getContent(locale.code);
  const path = pathname ? normalizePath(pathname) : "/404.html";

  return {
    path,
    basePath: null,
    url: pathname ? absoluteUrl(path) : `${SITE_URL}/404.html`,
    locale: locale.code,
    htmlLang: locale.htmlLang,
    ogLocale: locale.ogLocale,
    ogLocaleAlternates: [],
    alternates: [],
    title: content.seo.notFound.title,
    description: content.seo.notFound.description,
    robots: "noindex,follow",
    priority: 0,
    lastmod: site.lastUpdated,
    jsonLd: null,
  };
}

const routeMap = new Map();

for (const locale of locales) {
  for (const route of buildLocaleRoutes(locale)) {
    routeMap.set(route.path, route);
  }
}

const prerenderRoutes = [...routeMap.values()];

export function getPageMetadata(pathname) {
  const path = normalizePath(pathname);

  return (
    routeMap.get(path) ??
    buildNotFoundMetadata(getLocaleFromPath(path), path)
  );
}

export function getNotFoundMetadata(localeCode = DEFAULT_LOCALE) {
  return buildNotFoundMetadata(localeCode);
}

export function getPrerenderRoutes() {
  return prerenderRoutes;
}

export function getStaticPaths() {
  return [...new Set(prerenderRoutes.map((route) => stripLocalePrefix(route.path)))];
}

function setMeta(doc, key, value, attribute = "name") {
  let element = doc.head.querySelector(`meta[${attribute}="${key}"]`);

  if (!element) {
    element = doc.createElement("meta");
    element.setAttribute(attribute, key);
    doc.head.appendChild(element);
  }

  element.setAttribute("content", value);
}

function removeMeta(doc, key, attribute = "name") {
  doc.head
    .querySelectorAll(`meta[${attribute}="${key}"]`)
    .forEach((element) => element.remove());
}

function syncAlternateLinks(doc, metadata) {
  doc.head
    .querySelectorAll('link[rel="alternate"][hreflang]')
    .forEach((element) => element.remove());

  for (const alternate of metadata.alternates) {
    const link = doc.createElement("link");
    link.rel = "alternate";
    link.hreflang = alternate.hreflang;
    link.href = alternate.href;
    doc.head.appendChild(link);
  }
}

export function applyMetadata(metadata, doc = document) {
  doc.documentElement.lang = metadata.htmlLang;
  doc.title = metadata.title;

  setMeta(doc, "description", metadata.description);
  setMeta(doc, "robots", metadata.robots);
  setMeta(doc, "og:type", "website", "property");
  setMeta(doc, "og:site_name", site.name, "property");
  setMeta(doc, "og:locale", metadata.ogLocale, "property");
  setMeta(doc, "og:title", metadata.title, "property");
  setMeta(doc, "og:description", metadata.description, "property");
  setMeta(doc, "og:url", metadata.url, "property");
  setMeta(doc, "twitter:card", "summary");
  setMeta(doc, "twitter:title", metadata.title);
  setMeta(doc, "twitter:description", metadata.description);

  removeMeta(doc, "og:locale:alternate", "property");
  for (const ogLocale of metadata.ogLocaleAlternates) {
    const element = doc.createElement("meta");
    element.setAttribute("property", "og:locale:alternate");
    element.setAttribute("content", ogLocale);
    doc.head.appendChild(element);
  }

  syncAlternateLinks(doc, metadata);

  let canonical = doc.head.querySelector('link[rel="canonical"]');

  if (!canonical) {
    canonical = doc.createElement("link");
    canonical.setAttribute("rel", "canonical");
    doc.head.appendChild(canonical);
  }

  canonical.setAttribute("href", metadata.url);

  let jsonLd = doc.getElementById("page-jsonld");

  if (!metadata.jsonLd) {
    jsonLd?.remove();
    return;
  }

  if (!jsonLd) {
    jsonLd = doc.createElement("script");
    jsonLd.type = "application/ld+json";
    jsonLd.id = "page-jsonld";
    doc.head.appendChild(jsonLd);
  }

  jsonLd.textContent = JSON.stringify(metadata.jsonLd);
}
