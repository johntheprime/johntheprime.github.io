import { site } from "../data/site";
import { localizePath } from "../i18n/locales";

export const SITE_URL = site.url;

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

function absolute(path) {
  return `${SITE_URL}${path}`;
}

export function personRef() {
  return { "@id": PERSON_ID };
}

export function personNode(content, locale) {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: site.name,
    url: absolute(localizePath("/about/", locale.code)),
    jobTitle: content.site.role,
    description: content.site.description,
    sameAs: [site.github],
  };
}

export function websiteNode(content, locale) {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: absolute(localizePath("/", locale.code)),
    name: `${site.name} — ${content.site.role}`,
    description: content.site.description,
    inLanguage: locale.htmlLang,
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
      item: absolute(item.path),
    })),
  };
}

export function collectionPageNode(path, name, description, items) {
  const url = absolute(path);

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
        url: absolute(item.path),
      })),
    },
  };
}

export function profilePageNode(path, name, description) {
  const url = absolute(path);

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
  const url = absolute(path);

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
  const url = absolute(path);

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
  const url = absolute(path);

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
