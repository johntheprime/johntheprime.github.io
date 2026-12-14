import { Link } from "react-router-dom";
import { site } from "../data/site";

export default function About() {
  return (
    <div className="container about-page">
      <section className="about-hero">
        <div>
          <p className="eyebrow">About</p>
          <h1>Engineer with a bias for useful software.</h1>
          <p className="lede">
            I&apos;m John, a software engineer who likes tools that are small
            enough to understand, private enough to trust, and documented well
            enough to change.
          </p>
        </div>

        <aside className="card about-hero__aside">
          <p className="eyebrow">At a glance</p>
          <dl className="detail-meta">
            <div>
              <dt>Role</dt>
              <dd>{site.role}</dd>
            </div>
            <div>
              <dt>Handle</dt>
              <dd>@{site.handle}</dd>
            </div>
            <div>
              <dt>Focus</dt>
              <dd>Local-first and developer tools</dd>
            </div>
            <div>
              <dt>Elsewhere</dt>
              <dd>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  GitHub ↗
                </a>
              </dd>
            </div>
          </dl>
        </aside>
      </section>

      <div className="about-grid">
        <section className="prose">
          <h2>What I work on</h2>
          <p>
            I build software across the stack: Android apps that keep data on
            the device, browser extensions that export information people
            already own, Python services with readable internals, and
            language experiments that make programming concepts concrete.
          </p>
          <p>
            My default stack is Python, React, FastAPI, Django, and MySQL, with
            Docker for deployment. I also work in Kotlin, Rust, and Zig when a
            project calls for it. Recently I have been spending more time on
            LLM tooling, retrieval, and agentic workflows.
          </p>
          <p>
            The common thread is not a language or framework. It is a
            preference for software that is honest about what it does, keeps
            user data under the user&apos;s control, and leaves a clear trail
            for the next person who has to maintain it.
          </p>
        </section>

        <aside>
          <div className="skill-groups">
            {site.skills.map((group) => (
              <section className="card skill-group" key={group.label}>
                <h3>{group.label}</h3>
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
            <p className="eyebrow">Principles</p>
            <h2>How I like to build.</h2>
          </div>
        </div>
        <div className="principles">
          {site.principles.map((principle) => (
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
            <p className="eyebrow">Contact</p>
            <h2>Find the work on GitHub.</h2>
            <p>
              Issues, pull requests, and release notes are the best way to
              follow what is changing. The site tools are free to use and run
              locally in your browser.
            </p>
          </div>
          <div className="cta-panel__actions">
            <a
              className="button button--primary"
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>
            <Link className="button button--ghost" to="/tools/">
              Try the tools
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
