import { Link } from "react-router-dom";
import ProjectCard from "../components/ProjectCard";
import { projects } from "../data/projects";
import { site } from "../data/site";

const featuredProjects = projects.filter((project) => project.featured).slice(0, 3);

export default function Home() {
  return (
    <>
      <section className="container hero">
        <div>
          <p className="hero__badge">Open source · Local-first</p>
          <h1 className="hero__title">
            I build tools that{" "}
            <span className="hero__accent">respect your data.</span>
          </h1>
          <p className="hero__lede">
            I&apos;m John, a software engineer building local-first apps,
            browser extensions, and developer tools. Everything here is
            designed to solve a specific problem without taking more than it
            needs.
          </p>
          <div className="hero__actions">
            <Link className="button button--primary" to="/projects/">
              Explore projects
            </Link>
            <a
              className="button button--ghost"
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              View GitHub ↗
            </a>
          </div>
          <div className="hero__meta">
            <div className="stat">
              <span className="stat__value">Local-first</span>
              <span className="stat__label">Data stays on device</span>
            </div>
            <div className="stat">
              <span className="stat__value">Client-side</span>
              <span className="stat__label">No uploads or accounts</span>
            </div>
            <div className="stat">
              <span className="stat__value">Open source</span>
              <span className="stat__label">Built and documented in public</span>
            </div>
          </div>
        </div>

        <div className="hero__visual" aria-hidden="true">
          <div className="terminal-card">
            <div className="terminal-card__bar">
              <span className="terminal-card__dot" />
              <span className="terminal-card__dot" />
              <span className="terminal-card__dot" />
              <span className="terminal-card__title">john@localhost</span>
            </div>
            <div className="terminal-card__body">
              <div className="terminal-line">
                <span className="terminal-prompt">$</span>
                <span className="terminal-value">whoami</span>
              </div>
              <div className="terminal-line">
                <span className="terminal-value">john — software engineer</span>
              </div>
              <div className="terminal-line">
                <span className="terminal-prompt">$</span>
                <span className="terminal-value">cat focus.txt</span>
              </div>
              <div className="terminal-line">
                <span className="terminal-comment">local-first apps</span>
              </div>
              <div className="terminal-line">
                <span className="terminal-comment">browser tools</span>
              </div>
              <div className="terminal-line">
                <span className="terminal-comment">language experiments</span>
              </div>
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
            <p className="eyebrow">Focus</p>
            <h2>Software with a narrow scope and a clear purpose.</h2>
            <p>
              I prefer small, understandable systems over sprawling platforms.
              These are the areas I keep coming back to.
            </p>
          </div>
        </div>

        <div className="focus-grid">
          {site.focus.map((item) => (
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
            <p className="eyebrow">Selected work</p>
            <h2>Projects with a point of view.</h2>
            <p>
              A few original projects that show how I think about privacy,
              tooling, and maintainable systems.
            </p>
          </div>
          <Link
            className="button button--ghost section-head__action"
            to="/projects/"
          >
            All projects
          </Link>
        </div>

        <div className="project-grid">
          {featuredProjects.map((project) => (
            <ProjectCard project={project} key={project.slug} />
          ))}
        </div>
      </section>

      <section className="container section">
        <div className="cta-panel">
          <div>
            <p className="eyebrow">Open source</p>
            <h2>Built in the open, documented as it goes.</h2>
            <p>
              Source code, release notes, and the decisions behind the tools
              live on GitHub. If something is useful, take it apart and make
              it your own.
            </p>
          </div>
          <div className="cta-panel__actions">
            <a
              className="button button--primary"
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              Browse GitHub ↗
            </a>
            <Link className="button button--ghost" to="/about/">
              About John
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
