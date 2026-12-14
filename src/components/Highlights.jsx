import { Link } from "react-router-dom";

export default function Highlights() {
  return (
    <section className="highlights">
      <Link to="/tools" className="card link-card">
        🛠️ <strong>Tools</strong><br />Custom utilities for developers.
      </Link>

      <a
        href="https://github.com/johntheprime"
        className="card link-card"
        target="_blank"
        rel="noopener noreferrer"
      >
        🐙 <strong>GitHub</strong><br />Open-source projects and experiments.
      </a>

      <Link to="/about" className="card link-card">
        🏠 <strong>About</strong><br />Learn more about this site.
      </Link>
    </section>
  );
}
