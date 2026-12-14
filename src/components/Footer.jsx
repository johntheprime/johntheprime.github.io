import { Link } from "react-router-dom";
import { site } from "../data/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="site-footer__grid">
          <div className="site-footer__brand">
            <Link to="/" className="brand">
              <span className="brand__mark" aria-hidden="true">J</span>
              <span className="brand__text">
                <strong>{site.name}</strong>
                <span>{site.role}</span>
              </span>
            </Link>
            <p>
              Local-first apps, browser tools, and language experiments.
              Built in the open and documented as it goes.
            </p>
          </div>

          <div>
            <h2>Navigate</h2>
            <ul>
              {site.nav.map((item) => (
                <li key={item.to}>
                  <Link to={item.to}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2>Elsewhere</h2>
            <ul>
              <li>
                <a href={site.github} target="_blank" rel="noopener noreferrer">
                  GitHub ↗
                </a>
              </li>
              <li>
                <a href={`${site.url}/sitemap.xml`}>Sitemap</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p>© {site.copyrightYear} {site.name}. All rights reserved.</p>
          <p>Built with React and Vite. Hosted on GitHub Pages.</p>
        </div>
      </div>
    </footer>
  );
}
