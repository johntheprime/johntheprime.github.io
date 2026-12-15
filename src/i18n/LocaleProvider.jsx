import { useMemo } from "react";
import { useLocation } from "react-router-dom";
import { getContent } from "./index";
import { LocaleContext } from "./locale-context";
import {
  getLocale,
  getLocaleFromPath,
  getLocaleSwitchPath,
  localizePath,
} from "./locales";

export default function LocaleProvider({ children }) {
  const { pathname } = useLocation();
  const locale = getLocale(getLocaleFromPath(pathname));
  const content = getContent(locale.code);

  const value = useMemo(
    () => ({
      locale,
      content,
      path: (path) => localizePath(path, locale.code),
      switchPath: (code) => getLocaleSwitchPath(pathname, code),
    }),
    [locale, content, pathname],
  );

  return (
    <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>
  );
}
