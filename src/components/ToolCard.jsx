import { Link } from "react-router-dom";

function ToolIcon({ name }) {
  if (name === "password") {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <rect x="4" y="10" width="16" height="10" rx="2" />
        <path d="M8 10V7a4 4 0 0 1 8 0v3M12 14v2" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="7" height="7" rx="1" />
      <rect x="14" y="3" width="7" height="7" rx="1" />
      <rect x="3" y="14" width="7" height="7" rx="1" />
      <path d="M14 14h3v3h-3zM20 14h1M14 20h3M20 17v4" />
    </svg>
  );
}

export default function ToolCard({ tool }) {
  return (
    <article className="card tool-card">
      <span className="tool-card__icon">
        <ToolIcon name={tool.icon} />
      </span>
      <div>
        <h3>
          <Link to={tool.path}>{tool.name}</Link>
        </h3>
        <p>{tool.tagline}</p>
      </div>
      <div className="pill-row">
        <span className="badge badge--accent">{tool.status}</span>
        <span className="badge">Client-side</span>
      </div>
      <Link className="link-arrow" to={tool.path}>
        Open tool
      </Link>
    </article>
  );
}
