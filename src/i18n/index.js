import de from "./content/de";
import en from "./content/en";
import es from "./content/es";
import fr from "./content/fr";
import it from "./content/it";
import zhHans from "./content/zh-Hans";
import zhHant from "./content/zh-Hant";
import { DEFAULT_LOCALE } from "./locales";

/**
 * Locale dictionaries.
 *
 * Every locale must expose exactly the same structure. `content.test.js`
 * enforces that parity so a change to the English source cannot ship without
 * the other locales being updated at the same time.
 */
export const dictionaries = {
  en,
  "zh-Hans": zhHans,
  "zh-Hant": zhHant,
  fr,
  it,
  de,
  es,
};

export function getContent(localeCode = DEFAULT_LOCALE) {
  return dictionaries[localeCode] ?? dictionaries[DEFAULT_LOCALE];
}

/** Replaces `{name}` placeholders with values from `params`. */
export function interpolate(template, params = {}) {
  return String(template).replace(/\{(\w+)\}/g, (match, key) =>
    Object.hasOwn(params, key) ? String(params[key]) : match,
  );
}

/** Project structural data plus the localized copy for one project. */
export function localizeProject(project, content) {
  const copy = content.projects[project.slug];

  return {
    ...project,
    tagline: copy.tagline,
    summary: copy.summary,
    description: copy.description,
    highlights: copy.highlights,
  };
}

/** Tool structural data plus the localized copy for one tool. */
export function localizeTool(tool, content) {
  return { ...tool, ...content.tools[tool.slug] };
}
