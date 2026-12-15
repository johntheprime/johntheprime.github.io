import { site } from "../data/site";

export const SITE_URL = site.url;

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

export function personRef() {
  return { "@id": PERSON_ID };
}

export function personNode() {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: site.name,
    url: `${SITE_URL}/about/`,
    jobTitle: site.role,
    description: site.description,
    sameAs: [site.github],
  };
}

export function websiteNode() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: `${site.name} — ${site.role}`,
    description: site.description,
    inLanguage: "en",
    publisher: personRef(),
  };
}

export function breadcrumbNode(url, items) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function collectionPageNode(path, name, description, items) {
  const url = `${SITE_URL}${path}`;

  return {
    "@type": "CollectionPage",
    "@id": `${url}#collection`,
    url,
    name,
    description,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: {
      "@type": "ItemList",
      itemListElement: items.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.name,
        url: `${SITE_URL}${item.path}`,
      })),
    },
  };
}

export function profilePageNode(path, name, description) {
  const url = `${SITE_URL}${path}`;

  return {
    "@type": "ProfilePage",
    "@id": `${url}#profile`,
    url,
    name,
    description,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: personRef(),
  };
}

export function softwareNode(project, path) {
  const url = `${SITE_URL}${path}`;

  return {
    "@type": "SoftwareSourceCode",
    "@id": `${url}#software`,
    name: project.name,
    description: project.summary,
    url,
    codeRepository: `https://github.com/${project.repo}`,
    programmingLanguage: project.language,
    keywords: project.stack.join(", "),
    license: project.license
      ? `https://spdx.org/licenses/${project.license}.html`
      : undefined,
    dateCreated: project.created,
    dateModified: project.updated,
    author: personRef(),
  };
}

export function webApplicationNode(tool, path) {
  const url = `${SITE_URL}${path}`;

  return {
    "@type": "WebApplication",
    "@id": `${url}#app`,
    name: tool.name,
    description: tool.description,
    url,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: "Any",
    browserRequirements: "Requires JavaScript",
    isAccessibleForFree: true,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    featureList: tool.features,
    publisher: personRef(),
  };
}

export function faqPageNode(tool, path) {
  const url = `${SITE_URL}${path}`;

  return {
    "@type": "FAQPage",
    "@id": `${url}#faq`,
    url,
    mainEntity: tool.faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildGraph(nodes) {
  return {
    "@context": "https://schema.org",
    "@graph": nodes.filter(Boolean),
  };
}
