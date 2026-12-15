import { Link } from "react-router-dom";
import { site } from "../data/site";
import { interpolate } from "../i18n";
import { useLocale } from "../i18n/locale-context";

export default function Footer() {
  const { content, path } = useLocale();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <Link to={path("/")} className="brand">
              <span className="brand__mark" aria-hidden="true">J</span>
              <span className="brand__text">
                <strong>{site.name}</strong>
                <span>{content.site.role}</span>
              </span>
            </Link>
            <p>{content.site.footerBlurb}</p>
          </div>

          <div>
            <h2>{content.site.footerNavHeading}</h2>
            <ul>
              {site.nav.map((item) => (
                <li key={item.key}>
                  <Link to={path(item.path)}>{content.nav[item.key]}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2>{content.site.footerElsewhereHeading}</h2>
            <ul>
              <li>
                <a href={site.github} target="_blank" rel="noopener noreferrer">
                  {content.ui.github}
                </a>
              </li>
              <li>
                <a href={`${site.url}/sitemap.xml`}>{content.site.sitemap}</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>
            {interpolate(content.site.rights, {
              year: site.copyrightYear,
              name: site.name,
            })}
          </p>
          <p>{content.site.builtWith}</p>
        </div>
      </div>
    </footer>
  );
}
