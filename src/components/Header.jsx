import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { site } from "../data/site";
import { useLocale } from "../i18n/locale-context";
import { locales } from "../i18n/locales";

function ThemeIcon() {
  return (
    <>
      <svg
        className="icon-moon"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
      </svg>
      <svg
        className="icon-sun"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
      </svg>
    </>
  );
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.55v-2.14c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.36.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.79 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.14v3.18c0 .3.21.67.8.55A11.5 11.5 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  );
}

function MenuIcon({ open }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true"
    >
      {open ? (
        <path d="M6 6l12 12M18 6 6 18" />
      ) : (
        <path d="M4 7h16M4 12h16M4 17h16" />
      )}
    </svg>
  );
}

function LanguageIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.87 15.07l-2.54-2.51.03-.03A17.52 17.52 0 0 0 14.07 6H17V4h-7V2H8v2H1v2h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11.76-2.04zM18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2l-4.5-12zm-2.62 7l1.62-4.33L19.12 17h-3.24z" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12.5l4.5 4.5L19 6.5" />
    </svg>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { locale, content, path, switchPath } = useLocale();
  const langRef = useRef(null);
  const langPanelRef = useRef(null);

  useEffect(() => {
    setMenuOpen(false);
    setLangOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen && !langOpen) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        if (langOpen) {
          setLangOpen(false);
          langRef.current?.querySelector("button")?.focus();
        }
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen, langOpen]);

  useEffect(() => {
    if (!langOpen) return undefined;

    const onPointerDown = (event) => {
      if (langRef.current && !langRef.current.contains(event.target)) {
        setLangOpen(false);
      }
    };

    document.addEventListener("pointerdown", onPointerDown);
    return () => document.removeEventListener("pointerdown", onPointerDown);
  }, [langOpen]);

  useEffect(() => {
    if (!langOpen) return;
    const panel = langPanelRef.current;
    if (!panel) return;
    const current = panel.querySelector("[data-current='true']");
    const first = panel.querySelector("button");
    (current ?? first)?.focus();
  }, [langOpen]);

  const selectLanguage = (code) => {
    setLangOpen(false);
    if (code !== locale.code) {
      navigate(switchPath(code));
    }
  };

  const toggleTheme = () => {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage may be unavailable; the theme still applies for this session.
    }
  };

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <Link to={path("/")} className="brand">
          <span className="brand__mark" aria-hidden="true">J</span>
          <span className="brand__text">
            <strong>{site.name}</strong>
            <span>{content.site.role}</span>
          </span>
        </Link>

        <nav className="site-nav" aria-label={content.ui.primaryNav}>
          {site.nav.map((item) => (
            <NavLink
              key={item.key}
              to={path(item.path)}
              className="nav-link"
              end={item.path === "/"}
            >
              {content.nav[item.key]}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <div className="language-menu" ref={langRef}>
            <button
              type="button"
              className="icon-button"
              onClick={() => {
                setMenuOpen(false);
                setLangOpen((open) => !open);
              }}
              aria-expanded={langOpen}
              aria-controls="language-menu"
              aria-label={content.ui.changeLanguage}
              title={content.ui.changeLanguage}
            >
              <LanguageIcon />
              <span className="sr-only">{locale.label}</span>
            </button>

            {langOpen && (
              <div
                id="language-menu"
                className="language-menu__panel"
                ref={langPanelRef}
                role="group"
                aria-label={content.ui.changeLanguage}
              >
                {locales.map((option) => {
                  const isCurrent = option.code === locale.code;

                  return (
                    <button
                      key={option.code}
                      type="button"
                      className={`language-menu__item${isCurrent ? " is-current" : ""}`}
                      lang={option.htmlLang}
                      aria-current={isCurrent ? "true" : undefined}
                      data-current={isCurrent}
                      onClick={() => selectLanguage(option.code)}
                    >
                      <span>{option.label}</span>
                      {isCurrent && <CheckIcon />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <a
            className="icon-button icon-button--github"
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={content.ui.githubProfile}
          >
            <GitHubIcon />
          </a>
          <button
            type="button"
            className="icon-button"
            onClick={toggleTheme}
            aria-label={content.ui.toggleTheme}
          >
            <ThemeIcon />
          </button>
          <button
            type="button"
            className="menu-button"
            onClick={() => {
              setLangOpen(false);
              setMenuOpen((open) => !open);
            }}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav"
            aria-label={menuOpen ? content.ui.closeMenu : content.ui.openMenu}
          >
            <MenuIcon open={menuOpen} />
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          id="mobile-nav"
          className="mobile-nav"
          aria-label={content.ui.mobileNav}
        >
          {site.nav.map((item) => (
            <NavLink
              key={item.key}
              to={path(item.path)}
              className="nav-link"
              end={item.path === "/"}
            >
              {content.nav[item.key]}
            </NavLink>
          ))}
          <a
            className="nav-link"
            href={site.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            {content.ui.github}
          </a>
        </nav>
      )}
    </header>
  );
}
