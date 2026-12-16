/**
 * Structural tool data. Translatable copy lives in the locale dictionaries
 * under `tools.<slug>`.
 */
export const tools = [
  {
    slug: "qr-generator",
    path: "/tools/qr-generator/",
    icon: "qr",
    status: "available",
  },
  {
    slug: "password-generator",
    path: "/tools/password-generator/",
    icon: "password",
    status: "available",
  },
  {
    slug: "image-compressor",
    path: "/tools/image-compressor/",
    icon: "image",
    status: "available",
  },
];

export function getToolBySlug(slug) {
  return tools.find((tool) => tool.slug === slug);
}
