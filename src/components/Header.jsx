import { useEffect, useState } from "react";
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

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { locale, content, path, switchPath } = useLocale();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const onKeyDown = (event) => {
      if (event.key === "Escape") setMenuOpen(false);
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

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
          <label className="language-switcher">
            <span className="sr-only">{content.ui.changeLanguage}</span>
            <select
              value={locale.code}
              onChange={(event) => navigate(switchPath(event.target.value))}
              aria-label={content.ui.changeLanguage}
            >
              {locales.map((option) => (
                <option key={option.code} value={option.code} lang={option.htmlLang}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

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
            onClick={() => setMenuOpen((open) => !open)}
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
