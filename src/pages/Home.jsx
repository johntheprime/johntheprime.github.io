import { Link } from "react-router-dom";
import ProjectCard from "../components/ProjectCard";
import ToolCard from "../components/ToolCard";
import { projects } from "../data/projects";
import { site } from "../data/site";
import { tools } from "../data/tools";
import { localizeProject, localizeTool } from "../i18n";
import { useLocale } from "../i18n/locale-context";

const featuredProjects = projects.filter((project) => project.featured).slice(0, 3);

export default function Home() {
  const { content, path } = useLocale();
  const copy = content.home;

  return (
    <>
      <section className="container hero">
        <div>
          <p className="hero__badge">{copy.badge}</p>
          <h1 className="hero__title">
            {copy.titleA}
            <span className="hero__accent">{copy.titleAccent}</span>
          </h1>
          <p className="hero__lede">{copy.lede}</p>
          <div className="hero__actions">
            <Link className="button button--primary" to={path("/projects/")}>
              {copy.exploreProjects}
            </Link>
            <a
              className="button button--ghost"
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              {copy.viewGithub}
            </a>
          </div>
          <div className="hero__meta">
            {copy.stats.map((stat) => (
              <div className="stat" key={stat.value}>
                <span className="stat__value">{stat.value}</span>
                <span className="stat__label">{stat.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="terminal-card">
            <div className="terminal-card__bar">
              <span className="terminal-card__dot" />
              <span className="terminal-card__dot" />
              <span className="terminal-card__dot" />
              <span className="terminal-card__title">
                {copy.terminal.title}
              </span>
            </div>
            <div className="terminal-card__body">
              <div className="terminal-line">
                <span className="terminal-prompt">$</span>
                <span className="terminal-value">whoami</span>
              </div>
              <div className="terminal-line">
                <span className="terminal-value">{copy.terminal.whoami}</span>
              </div>
              <div className="terminal-line">
                <span className="terminal-prompt">$</span>
                <span className="terminal-value">cat focus.txt</span>
              </div>
              {copy.terminal.focus.map((item) => (
                <div className="terminal-line" key={item}>
                  <span className="terminal-comment">{item}</span>
                </div>
              ))}
              <div className="terminal-line">
                <span className="terminal-prompt">$</span>
                <span className="terminal-value">ls ~/github</span>
              </div>
              <div className="terminal-line">
                <span className="terminal-key">pocket_weibo/</span>
                <span className="terminal-key">youtube-comments/</span>
                <span className="terminal-key">zpython/</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container section">
        <div className="section-head">
          <div>
            <p className="eyebrow">{copy.toolsEyebrow}</p>
            <h2>{copy.toolsTitle}</h2>
            <p>{copy.toolsLede}</p>
          </div>
          <Link
            className="button button--ghost section-head__action"
            to={path("/tools/")}
          >
            {content.ui.tryTheTools}
          </Link>
        </div>

        <div className="tool-grid">
          {tools.map((tool) => (
            <ToolCard tool={localizeTool(tool, content)} key={tool.slug} />
          ))}
        </div>
      </section>

      <section className="container section">
        <div className="section-head">
          <div>
            <p className="eyebrow">{copy.focusEyebrow}</p>
            <h2>{copy.focusTitle}</h2>
            <p>{copy.focusLede}</p>
          </div>
        </div>

        <div className="focus-grid">
          {content.site.focus.map((item) => (
            <article className="card focus-card" key={item.title}>
              <span className="focus-card__tag">{item.tag}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="container section">
        <div className="section-head">
          <div>
            <p className="eyebrow">{copy.selectedEyebrow}</p>
            <h2>{copy.selectedTitle}</h2>
            <p>{copy.selectedLede}</p>
          </div>
          <Link
            className="button button--ghost section-head__action"
            to={path("/projects/")}
          >
            {content.ui.allProjects}
          </Link>
        </div>

        <div className="project-grid">
          {featuredProjects.map((project) => (
            <ProjectCard
              project={localizeProject(project, content)}
              key={project.slug}
            />
          ))}
        </div>
      </section>

      <section className="container section">
        <div className="cta-panel">
          <div>
            <p className="eyebrow">{copy.openSourceEyebrow}</p>
            <h2>{copy.openSourceTitle}</h2>
            <p>{copy.openSourceBody}</p>
          </div>
          <div className="cta-panel__actions">
            <a
              className="button button--primary"
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              {copy.browseGithub}
            </a>
            <Link className="button button--ghost" to={path("/about/")}>
              {copy.aboutJohn}
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
