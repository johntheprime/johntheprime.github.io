import { projects } from "../data/projects";
import { site } from "../data/site";
import { tools } from "../data/tools";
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

export const SITE_URL = site.url;

export function normalizePath(pathname = "/") {
  const clean = pathname.split("?")[0].split("#")[0] || "/";
  const leading = clean.startsWith("/") ? clean : `/${clean}`;

  if (leading === "/") return "/";
  return leading.endsWith("/") ? leading : `${leading}/`;
}

export function absoluteUrl(path) {
  return `${SITE_URL}${normalizePath(path)}`;
}

function truncate(text, max = 158) {
  if (text.length <= max) return text;
  const slice = text.slice(0, max);
  const lastSpace = slice.lastIndexOf(" ");
  const cut = lastSpace > 0 ? slice.slice(0, lastSpace) : slice;
  return `${cut.replace(/[.,;:]$/, "")}…`;
}

function pageMetadata({
  path,
  title,
  description,
  priority = 0.6,
  lastmod = site.lastUpdated,
  jsonLd = null,
  robots = "index,follow",
}) {
  return {
    path: normalizePath(path),
    url: absoluteUrl(path),
    title,
    description,
    robots,
    priority,
    lastmod,
    jsonLd,
  };
}

const baseNodes = [personNode(), websiteNode()];

const homeMetadata = pageMetadata({
  path: "/",
  title: "John — Software Engineer, Open-Source Tools & Projects",
  description: site.description,
  priority: 1,
  jsonLd: buildGraph(baseNodes),
});

const projectsMetadata = pageMetadata({
  path: "/projects/",
  title: "Projects — Open-Source Apps & Developer Tools | John",
  description:
    "A curated showcase of original open-source projects: Android apps, browser extensions, web services, and systems experiments.",
  priority: 0.9,
  jsonLd: buildGraph([
    ...baseNodes,
    collectionPageNode(
      "/projects/",
      "Projects",
      "Original open-source apps, browser tools, web services, and systems projects.",
      projects.map((project) => ({
        name: project.name,
        path: `/projects/${project.slug}/`,
      })),
    ),
    breadcrumbNode(`${SITE_URL}/projects/`, [
      { name: "Home", path: "/" },
      { name: "Projects", path: "/projects/" },
    ]),
  ]),
});

const toolsMetadata = pageMetadata({
  path: "/tools/",
  title: "Tools & Downloads — QR, Password, Browser Extensions | John",
  description:
    "Free browser tools and direct downloads: QR code generator, password generator, Android apps, and Chrome extensions. Everything runs locally.",
  priority: 0.9,
  jsonLd: buildGraph([
    ...baseNodes,
    collectionPageNode(
      "/tools/",
      "Tools and downloads",
      "Privacy-friendly browser tools plus direct links to the latest app and extension releases.",
      tools.map((tool) => ({ name: tool.name, path: tool.path })),
    ),
    breadcrumbNode(`${SITE_URL}/tools/`, [
      { name: "Home", path: "/" },
      { name: "Tools", path: "/tools/" },
    ]),
  ]),
});

const aboutMetadata = pageMetadata({
  path: "/about/",
  title: "About John — Software Engineer | John",
  description:
    "John is a software engineer building local-first apps, browser extensions, and developer tools with Python, React, Kotlin, Rust, and Zig.",
  priority: 0.6,
  jsonLd: buildGraph([
    ...baseNodes,
    profilePageNode(
      "/about/",
      `About ${site.name}`,
      "Background, stack, and working principles of a software engineer focused on local-first tools.",
    ),
    breadcrumbNode(`${SITE_URL}/about/`, [
      { name: "Home", path: "/" },
      { name: "About", path: "/about/" },
    ]),
  ]),
});

const projectMetadata = projects.map((project) => {
  const path = `/projects/${project.slug}/`;
  const url = `${SITE_URL}${path}`;

  return pageMetadata({
    path,
    title: `${project.name} — ${project.tagline.replace(/\.$/, "")} | John`,
    description: truncate(project.summary),
    priority: project.featured ? 0.8 : 0.7,
    lastmod: project.updated,
    jsonLd: buildGraph([
      ...baseNodes,
      softwareNode(project, path),
      breadcrumbNode(url, [
        { name: "Home", path: "/" },
        { name: "Projects", path: "/projects/" },
        { name: project.name, path },
      ]),
    ]),
  });
});

const toolMetadata = tools.map((tool) => {
  const path = normalizePath(tool.path);
  const url = `${SITE_URL}${path}`;

  return pageMetadata({
    path,
    title:
      tool.seoTitle,
    description: tool.description,
    priority: 0.7,
    jsonLd: buildGraph([
      ...baseNodes,
      webApplicationNode(tool, path),
      faqPageNode(tool, path),
      breadcrumbNode(url, [
        { name: "Home", path: "/" },
        { name: "Tools", path: "/tools/" },
        { name: tool.name, path },
      ]),
    ]),
  });
});

const notFoundMetadata = pageMetadata({
  path: "/404.html",
  title: "Page not found | John",
  description: "This page does not exist. Browse the project showcase or the free browser tools instead.",
  priority: 0,
  robots: "noindex,follow",
});

const staticRoutes = [
  homeMetadata,
  projectsMetadata,
  toolsMetadata,
  aboutMetadata,
];

export function getPageMetadata(pathname) {
  const path = normalizePath(pathname);

  return (
    staticRoutes.find((metadata) => metadata.path === path) ??
    projectMetadata.find((metadata) => metadata.path === path) ??
    toolMetadata.find((metadata) => metadata.path === path) ??
    notFoundMetadata
  );
}

export function getNotFoundMetadata() {
  return notFoundMetadata;
}

export function getPrerenderRoutes() {
  return [
    homeMetadata,
    projectsMetadata,
    ...projectMetadata,
    toolsMetadata,
    ...toolMetadata,
    aboutMetadata,
  ];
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

export function applyMetadata(metadata, doc = document) {
  doc.title = metadata.title;

  setMeta(doc, "description", metadata.description);
  setMeta(doc, "robots", metadata.robots);
  setMeta(doc, "og:type", "website", "property");
  setMeta(doc, "og:site_name", site.name, "property");
  setMeta(doc, "og:locale", "en_US", "property");
  setMeta(doc, "og:title", metadata.title, "property");
  setMeta(doc, "og:description", metadata.description, "property");
  setMeta(doc, "og:url", metadata.url, "property");
  setMeta(doc, "twitter:card", "summary");
  setMeta(doc, "twitter:title", metadata.title);
  setMeta(doc, "twitter:description", metadata.description);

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
