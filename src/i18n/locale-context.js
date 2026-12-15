import { createContext, useContext } from "react";
import { DEFAULT_LOCALE, getLocale } from "./locales";
import { getContent } from "./index";

const fallbackLocale = getLocale(DEFAULT_LOCALE);

export const LocaleContext = createContext({
  locale: fallbackLocale,
  content: getContent(DEFAULT_LOCALE),
  path: (path) => path,
  switchPath: () => "/",
});

export function useLocale() {
  return useContext(LocaleContext);
}
