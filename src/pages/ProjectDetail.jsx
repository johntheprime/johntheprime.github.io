import { Link, useParams } from "react-router-dom";
import PrototypeDemo from "../components/PrototypeDemo";
import ReleaseCard from "../components/ReleaseCard";
import { getDownloadByProject } from "../data/downloads";
import { getProjectBySlug, getRelatedProjects } from "../data/projects";
import { localizeProject } from "../i18n";
import { useLocale } from "../i18n/locale-context";
import { formatDate } from "../lib/format";
import { getRelease } from "../lib/releases";
import NotFound from "./NotFound";

export default function ProjectDetail() {
  const { slug } = useParams();
  const { locale, content, path } = useLocale();
  const project = getProjectBySlug(slug);

  if (!project) {
    return <NotFound />;
  }

  const localized = localizeProject(project, content);
  const related = getRelatedProjects(project);
  const repoUrl = `https://github.com/${project.repo}`;
  const download = getDownloadByProject(project.slug);
  const hasRelease = Boolean(download && getRelease(download.repo));

  return (
    <div className="container project-detail">
      <nav className="breadcrumbs" aria-label={content.ui.breadcrumb}>
        <Link to={path("/")}>{content.nav.home}</Link>
        <span aria-hidden="true">/</span>
        <Link to={path("/projects/")}>{content.nav.projects}</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{project.name}</span>
      </nav>

      <div className="project-detail__grid">
        <article>
          <header className="project-detail__header">
            <p className="eyebrow">{content.ui.categories[project.category]}</p>
            <h1>{project.name}</h1>
            <p className="project-detail__tagline">{localized.tagline}</p>
            <div className="pill-row" style={{ marginTop: "1.2rem" }}>
              {project.stack.map((item) => (
                <span className="pill" key={item}>{item}</span>
              ))}
            </div>
          </header>

          <div className="project-detail__body prose">
            {localized.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}

            <h2>{content.ui.highlights}</h2>
            <ul className="highlight-list">
              {localized.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>

            <h2>{content.ui.stack}</h2>
            <div className="pill-row">
              {project.stack.map((item) => (
                <span className="pill" key={item}>{item}</span>
              ))}
            </div>
          </div>
        </article>

        <aside className="project-sidebar">
          <section className="card sidebar-card">
            <h2>{content.ui.details}</h2>
            <dl className="detail-meta">
              <div>
                <dt>{content.ui.languageLabel}</dt>
                <dd>{project.language}</dd>
              </div>
              <div>
                <dt>{content.ui.status}</dt>
                <dd>{content.ui.statuses[project.status]}</dd>
              </div>
              <div>
                <dt>{content.ui.license}</dt>
                <dd>{project.license ?? content.ui.notSpecified}</dd>
              </div>
              <div>
                <dt>{content.ui.updated}</dt>
                <dd>
                  <time dateTime={project.updated}>
                    {formatDate(project.updated, locale.intl)}
                  </time>
                </dd>
              </div>
            </dl>
          </section>

          <section className="card sidebar-card">
            <h2>{content.ui.links}</h2>
            <div className="sidebar-actions">
              <a
                className="button button--primary"
                href={repoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {content.ui.sourceOnGithub}
              </a>
              {hasRelease && (
                <a
                  className="button button--ghost"
                  href={`https://github.com/${download.repo}/releases`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {content.ui.releases}
                </a>
              )}
            </div>
          </section>

          {related.length > 0 && (
            <section className="card sidebar-card">
              <h2>{content.ui.relatedProjects}</h2>
              <div className="related-projects">
                {related.map((item) => (
                  <Link key={item.slug} to={path(`/projects/${item.slug}/`)}>
                    {item.name}
                    <span>{localizeProject(item, content).tagline}</span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </aside>
      </div>

      {project.prototype && <PrototypeDemo project={project} />}

      {download && (
        <section className="section">
          <div className="section-head">
            <div>
              <p className="eyebrow">{content.ui.download}</p>
              <h2>{content.ui.latestRelease}</h2>
              <p>{content.ui.releaseAssetsNote}</p>
            </div>
          </div>
          <div className="release-grid">
            <ReleaseCard download={download} />
          </div>
        </section>
      )}
    </div>
  );
}
