/**
 * Helpers for project UX prototype demos.
 *
 * A project may declare an optional `prototype` path inside its public GitHub
 * repository. `scripts/sync-prototypes.mjs` copies that self-contained HTML
 * file into `public/prototypes/<slug>/index.html`; project detail pages embed
 * the published copy in a sandboxed iframe.
 */

export const PROTOTYPE_ASSET_ROOT = "/prototypes";
export const PROTOTYPE_SOURCE_REF = "main";

export function getPrototypeAssetPath(slug) {
  return `${PROTOTYPE_ASSET_ROOT}/${slug}/index.html`;
}

export function getPrototypeSourceUrl(project) {
  if (!project?.repo || !project.prototype) return null;

  const path = project.prototype
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");

  return `https://raw.githubusercontent.com/${project.repo}/${PROTOTYPE_SOURCE_REF}/${path}`;
}

/** Prototype files are demo assets, not standalone search landing pages. */
export function markPrototypeNoindex(html) {
  if (/<meta\s+name=["']robots["']/i.test(html)) return html;

  return html.replace(
    /<head(\s[^>]*)?>/i,
    (match) => `${match}\n<meta name="robots" content="noindex,follow">`,
  );
}
