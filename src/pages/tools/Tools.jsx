import ToolCard from "../../components/ToolCard";
import ReleaseCard from "../../components/ReleaseCard";
import { projects } from "../../data/projects";
import { tools } from "../../data/tools";
import {
  getDeveloperDownloads,
  getDownloadTools,
} from "../../lib/releases";
import { Link } from "react-router-dom";

const installableTools = getDownloadTools(projects);
const developerDownloads = getDeveloperDownloads(projects);

export default function Tools() {
  return (
    <div className="container tools-page">
      <header className="page-intro">
        <p className="eyebrow">Tools</p>
        <h1>Small utilities that run in your browser.</h1>
        <p>
          No accounts, no uploads, and no server round-trips. These tools are
          built to do one job and keep your data on your device.
        </p>
      </header>

      <section>
        <div className="section-head">
          <div>
            <p className="eyebrow">Web tools</p>
            <h2>Open and use, no install required.</h2>
          </div>
        </div>

        <div className="tool-grid">
          {tools.map((tool) => (
            <ToolCard tool={tool} key={tool.slug} />
          ))}
        </div>
      </section>

      <section className="section">
        <div className="section-head">
          <div>
            <p className="eyebrow">Downloads</p>
            <h2>Installable tools.</h2>
            <p>
              Direct links to the latest GitHub Release for each app and
              extension, with the primary asset and checksums where available.
            </p>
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
            <p className="eyebrow">Developer downloads</p>
            <h2>Build artifacts for native projects.</h2>
            <p>
              Prebuilt libraries and toolchains that are meant to be linked
              into other projects, not installed as an app.
            </p>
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
            <p className="eyebrow">Privacy</p>
            <h2>Your input stays in the tab.</h2>
            <p>
              The generators use browser APIs only. There is no backend,
              analytics, or third-party request involved in creating a QR code
              or a password.
            </p>
          </div>
          <div className="cta-panel__actions">
            <Link className="button button--ghost" to="/about/">
              How I build
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
