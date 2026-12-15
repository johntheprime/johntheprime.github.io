/**
 * Locale registry and path helpers.
 *
 * English is the default locale and lives at the unprefixed URL. Every other
 * locale is served from `/<prefix>/...`. The helpers here are pure so they can
 * run in the browser, in tests, and during pre-rendering.
 */

export const DEFAULT_LOCALE = "en";

/**
 * Every `label` is an endonym: the language's own name in its own script.
 * The language switcher always shows these labels unchanged, whatever locale
 * is currently active, so people can recognise their own language in the list.
 */
export const locales = [
  {
    code: "en",
    prefix: "",
    htmlLang: "en",
    ogLocale: "en_US",
    intl: "en-US",
    label: "English",
  },
  {
    code: "zh-Hans",
    prefix: "zh-Hans",
    htmlLang: "zh-Hans",
    ogLocale: "zh_CN",
    intl: "zh-Hans",
    label: "简体中文",
  },
  {
    code: "zh-Hant",
    prefix: "zh-Hant",
    htmlLang: "zh-Hant",
    ogLocale: "zh_TW",
    intl: "zh-Hant",
    label: "繁體中文",
  },
  {
    code: "fr",
    prefix: "fr",
    htmlLang: "fr",
    ogLocale: "fr_FR",
    intl: "fr-FR",
    label: "Français",
  },
  {
    code: "it",
    prefix: "it",
    htmlLang: "it",
    ogLocale: "it_IT",
    intl: "it-IT",
    label: "Italiano",
  },
  {
    code: "de",
    prefix: "de",
    htmlLang: "de",
    ogLocale: "de_DE",
    intl: "de-DE",
    label: "Deutsch",
  },
  {
    code: "es",
    prefix: "es",
    htmlLang: "es",
    ogLocale: "es_ES",
    intl: "es-ES",
    label: "Español",
  },
];

const localesByCode = new Map(locales.map((locale) => [locale.code, locale]));
const localesByPrefix = new Map(
  locales.filter((locale) => locale.prefix).map((locale) => [locale.prefix, locale]),
);

export function getLocale(code) {
  return localesByCode.get(code) ?? localesByCode.get(DEFAULT_LOCALE);
}

export function isLocale(code) {
  return localesByCode.has(code);
}

export function normalizePath(pathname = "/") {
  const clean = pathname.split("?")[0].split("#")[0] || "/";
  const leading = clean.startsWith("/") ? clean : `/${clean}`;

  if (leading === "/") return "/";
  return leading.endsWith("/") ? leading : `${leading}/`;
}

/** Returns the locale code that owns a pathname. Unknown prefixes fall back to English. */
export function getLocaleFromPath(pathname = "/") {
  const first = pathname.split("/").filter(Boolean)[0];
  if (!first) return DEFAULT_LOCALE;
  return localesByPrefix.get(first)?.code ?? DEFAULT_LOCALE;
}

/** Adds the locale prefix to an unprefixed, site-relative path. */
export function localizePath(path, code = DEFAULT_LOCALE) {
  const normalized = normalizePath(path);
  const { prefix } = getLocale(code);

  if (!prefix) return normalized;
  return normalized === "/" ? `/${prefix}/` : `/${prefix}${normalized}`;
}

/** Removes the locale prefix and returns the canonical unprefixed path. */
export function stripLocalePrefix(pathname = "/") {
  const locale = getLocaleFromPath(pathname);
  const { prefix } = getLocale(locale);

  if (!prefix) return normalizePath(pathname);

  const stripped = pathname.replace(new RegExp(`^/${prefix}(?=/|$)`), "");
  return normalizePath(stripped || "/");
}

/** Maps the current pathname onto another locale, keeping the same page. */
export function getLocaleSwitchPath(pathname, code) {
  return localizePath(stripLocalePrefix(pathname), code);
}

/** Every locale alternate for the current page, including x-default. */
export function getAlternateLinks(pathname) {
  const basePath = stripLocalePrefix(pathname);
  const links = locales.map((locale) => ({
    code: locale.code,
    hreflang: locale.htmlLang,
    href: localizePath(basePath, locale.code),
  }));

  links.push({
    code: "x-default",
    hreflang: "x-default",
    href: localizePath(basePath, DEFAULT_LOCALE),
  });

  return links;
}
