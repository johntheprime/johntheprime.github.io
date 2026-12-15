import { Link } from "react-router-dom";
import { interpolate } from "../i18n";
import { useLocale } from "../i18n/locale-context";

export default function ProjectCard({ project }) {
  const { content, path } = useLocale();
  const projectPath = path(`/projects/${project.slug}/`);

  return (
    <article className="card project-card">
      <div className="project-card__top">
        <span
          className="language-dot"
          style={{ "--dot": project.languageColor }}
          aria-hidden="true"
        />
        <span>{project.language}</span>
        <span className="project-card__status">
          {content.ui.statuses[project.status]}
        </span>
      </div>

      <h3>
        <Link to={projectPath}>{project.name}</Link>
      </h3>
      <p className="project-card__desc">{project.tagline}</p>

      <div className="pill-row">
        {project.stack.slice(0, 3).map((item) => (
          <span className="pill" key={item}>{item}</span>
        ))}
      </div>

      <div className="project-card__footer">
        <Link className="link-arrow" to={projectPath}>
          {interpolate(content.ui.moreAbout, { name: project.name })}
        </Link>
        <a
          href={`https://github.com/${project.repo}`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={interpolate(content.ui.projectOnGithub, {
            name: project.name,
          })}
        >
          {content.ui.github}
        </a>
      </div>
    </article>
  );
}
