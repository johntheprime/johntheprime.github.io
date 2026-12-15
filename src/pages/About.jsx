import { Link } from "react-router-dom";
import { site } from "../data/site";
import { useLocale } from "../i18n/locale-context";

export default function About() {
  const { content, path } = useLocale();
  const copy = content.aboutPage;

  return (
    <div className="container about-page">
      <section className="about-hero">
        <div>
          <p className="eyebrow">{copy.eyebrow}</p>
          <h1>{copy.title}</h1>
          <p className="lede">{copy.lede}</p>
        </div>

        <aside className="card about-hero__aside">
          <p className="eyebrow">{copy.atAGlance}</p>
          <dl className="detail-meta">
            <div>
              <dt>{copy.role}</dt>
              <dd>{content.site.role}</dd>
            </div>
            <div>
              <dt>{copy.handle}</dt>
              <dd>@{site.handle}</dd>
            </div>
            <div>
              <dt>{copy.focus}</dt>
              <dd>{copy.focusValue}</dd>
            </div>
            <div>
              <dt>{copy.elsewhere}</dt>
              <dd>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {content.ui.github}
                </a>
              </dd>
            </div>
          </dl>
        </aside>
      </section>

      <div className="about-grid">
        <section className="prose">
          <h2>{copy.workTitle}</h2>
          {copy.workParagraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </section>

        <aside>
          <div className="skill-groups">
            {site.skills.map((group) => (
              <section className="card skill-group" key={group.key}>
                <h3>{content.site.skillLabels[group.key]}</h3>
                <div className="pill-row">
                  {group.items.map((item) => (
                    <span className="pill" key={item}>{item}</span>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </aside>
      </div>

      <section>
        <div className="section-head" style={{ marginTop: "3.5rem" }}>
          <div>
            <p className="eyebrow">{copy.principlesEyebrow}</p>
            <h2>{copy.principlesTitle}</h2>
          </div>
        </div>
        <div className="principles">
          {content.site.principles.map((principle) => (
            <article className="card principle" key={principle.title}>
              <h3>{principle.title}</h3>
              <p>{principle.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="cta-panel">
          <div>
            <p className="eyebrow">{copy.contactEyebrow}</p>
            <h2>{copy.contactTitle}</h2>
            <p>{copy.contactBody}</p>
          </div>
          <div className="cta-panel__actions">
            <a
              className="button button--primary"
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              {content.ui.github}
            </a>
            <Link className="button button--ghost" to={path("/tools/")}>
              {content.ui.tryTheTools}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
