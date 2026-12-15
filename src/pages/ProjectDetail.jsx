import { Link, useParams } from "react-router-dom";
import ReleaseCard from "../components/ReleaseCard";
import {
  getProjectBySlug,
  getRelatedProjects,
} from "../data/projects";
import { formatDate } from "../lib/format";
import NotFound from "./NotFound";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  if (!project) {
    return <NotFound />;
  }

  const related = getRelatedProjects(project);
  const repoUrl = `https://github.com/${project.repo}`;

  return (
    <div className="container project-detail">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link to="/projects/">Projects</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{project.name}</span>
      </nav>

      <div className="project-detail__grid">
        <article>
          <header className="project-detail__header">
            <p className="eyebrow">{project.category}</p>
            <h1>{project.name}</h1>
            <p className="project-detail__tagline">{project.tagline}</p>
            <div className="pill-row" style={{ marginTop: "1.2rem" }}>
              {project.stack.map((item) => (
                <span className="pill" key={item}>{item}</span>
              ))}
            </div>
          </header>

          <div className="project-detail__body prose">
            {project.description.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}

            <h2>Highlights</h2>
            <ul className="highlight-list">
              {project.highlights.map((highlight) => (
                <li key={highlight}>{highlight}</li>
              ))}
            </ul>

            <h2>Stack</h2>
            <div className="pill-row">
              {project.stack.map((item) => (
                <span className="pill" key={item}>{item}</span>
              ))}
            </div>
          </div>
        </article>

        <aside className="project-sidebar">
          <section className="card sidebar-card">
            <h2>Details</h2>
            <dl className="detail-meta">
              <div>
                <dt>Language</dt>
                <dd>{project.language}</dd>
              </div>
              <div>
                <dt>Status</dt>
                <dd>{project.status}</dd>
              </div>
              <div>
                <dt>License</dt>
                <dd>{project.license ?? "Not specified"}</dd>
              </div>
              <div>
                <dt>Updated</dt>
                <dd>
                  <time dateTime={project.updated}>
                    {formatDate(project.updated)}
                  </time>
                </dd>
              </div>
            </dl>
          </section>

          <section className="card sidebar-card">
            <h2>Links</h2>
            <div className="sidebar-actions">
              <a
                className="button button--primary"
                href={repoUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                Source on GitHub ↗
              </a>
              {project.releaseRepo && (
                <a
                  className="button button--ghost"
                  href={`https://github.com/${project.releaseRepo}/releases`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Releases ↗
                </a>
              )}
            </div>
          </section>

          {related.length > 0 && (
            <section className="card sidebar-card">
              <h2>Related projects</h2>
              <div className="related-projects">
                {related.map((item) => (
                  <Link key={item.slug} to={`/projects/${item.slug}/`}>
                    {item.name}
                    <span>{item.tagline}</span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </aside>
      </div>

      {project.releaseKind && (
        <section className="section">
          <div className="section-head">
            <div>
              <p className="eyebrow">Download</p>
              <h2>Latest release</h2>
              <p>
                Assets are pulled from the repository&apos;s GitHub Release
                data at build time.
              </p>
            </div>
          </div>
          <div className="release-grid">
            <ReleaseCard project={project} />
          </div>
        </section>
      )}
    </div>
  );
}
