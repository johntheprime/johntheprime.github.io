import { Link } from "react-router-dom";

export default function ProjectCard({ project }) {
  return (
    <article className="card project-card">
      <div className="project-card__top">
        <span
          className="language-dot"
          style={{ "--dot": project.languageColor }}
          aria-hidden="true"
        />
        <span>{project.language}</span>
        <span className="project-card__status">{project.status}</span>
      </div>

      <h3>
        <Link to={`/projects/${project.slug}/`}>{project.name}</Link>
      </h3>
      <p className="project-card__desc">{project.tagline}</p>

      <div className="pill-row">
        {project.stack.slice(0, 3).map((item) => (
          <span className="pill" key={item}>{item}</span>
        ))}
      </div>

      <div className="project-card__footer">
        <Link className="link-arrow" to={`/projects/${project.slug}/`}>
          More about {project.name}
        </Link>
        <a
          href={`https://github.com/${project.repo}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.name} on GitHub (opens in a new tab)`}
        >
          GitHub ↗
        </a>
      </div>
    </article>
  );
}
