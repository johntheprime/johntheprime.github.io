import { Link } from "react-router-dom";
import ReleaseCard from "../components/ReleaseCard";
import { downloadSections, getDownloadsBySection } from "../data/downloads";
import { useLocale } from "../i18n/locale-context";

export default function Downloads() {
  const { content, path } = useLocale();
  const copy = content.downloadsPage;

  return (
    <div className="container downloads-page">
      <header className="page-intro">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h1>{copy.title}</h1>
        <p>{copy.lede}</p>
      </header>

      {downloadSections.map((section) => {
        const items = getDownloadsBySection(section);

        if (items.length === 0) return null;

        return (
          <section className="section" key={section}>
            <div className="section-head">
              <div>
                <p className="eyebrow">{copy[`${section}Eyebrow`]}</p>
                <h2>{copy[`${section}Title`]}</h2>
                <p>{copy[`${section}Body`]}</p>
              </div>
            </div>

            <div className="release-grid">
              {items.map((download) => (
                <ReleaseCard download={download} key={download.slug} />
              ))}
            </div>
          </section>
        );
      })}

      <section className="section">
        <div className="cta-panel">
          <div>
            <p className="eyebrow">{copy.sourceEyebrow}</p>
            <h2>{copy.sourceTitle}</h2>
            <p>{copy.sourceBody}</p>
          </div>
          <div className="cta-panel__actions">
            <Link className="button button--ghost" to={path("/projects/")}>
              {copy.sourceAction}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
