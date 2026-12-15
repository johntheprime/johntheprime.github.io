import { Link } from "react-router-dom";
import ToolCard from "../../components/ToolCard";
import ReleaseCard from "../../components/ReleaseCard";
import { projects } from "../../data/projects";
import { tools } from "../../data/tools";
import { localizeTool } from "../../i18n";
import { useLocale } from "../../i18n/locale-context";
import {
  getDeveloperDownloads,
  getDownloadTools,
} from "../../lib/releases";

const installableTools = getDownloadTools(projects);
const developerDownloads = getDeveloperDownloads(projects);

export default function Tools() {
  const { content, path } = useLocale();
  const copy = content.toolsPage;

  return (
    <div className="container tools-page">
      <header className="page-intro">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h1>{copy.title}</h1>
        <p>{copy.lede}</p>
      </header>

      <section>
        <div className="section-head">
          <div>
            <p className="eyebrow">{copy.webEyebrow}</p>
            <h2>{copy.webTitle}</h2>
          </div>
        </div>

        <div className="tool-grid">
          {tools.map((tool) => (
            <ToolCard tool={localizeTool(tool, content)} key={tool.slug} />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="eyebrow">{copy.downloadsEyebrow}</p>
            <h2>{copy.downloadsTitle}</h2>
            <p>{copy.downloadsBody}</p>
          </div>
        </div>

        <div className="release-grid">
          {installableTools.map((project) => (
            <ReleaseCard project={project} key={project.slug} />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="eyebrow">{copy.developerEyebrow}</p>
            <h2>{copy.developerTitle}</h2>
            <p>{copy.developerBody}</p>
          </div>
        </div>

        <div className="release-grid">
          {developerDownloads.map((project) => (
            <ReleaseCard project={project} key={project.slug} />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="cta-panel">
          <div>
            <p className="eyebrow">{copy.privacyEyebrow}</p>
            <h2>{copy.privacyTitle}</h2>
            <p>{copy.privacyBody}</p>
          </div>
          <div className="cta-panel__actions">
            <Link className="button button--ghost" to={path("/about/")}>
              {content.ui.howIBuild}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
