import { Link } from "react-router-dom";
import { useLocale } from "../i18n/locale-context";

function ToolIcon({ name }) {
  if (name === "image") {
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
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <circle cx="8.5" cy="9.5" r="1.5" />
        <path d="m21 15-5-5L5 20" />
      </svg>
    );
  }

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
  const { content, path } = useLocale();
  const toolPath = path(tool.path);

  return (
    <article className="card tool-card">
      <span className="tool-card__icon">
        <ToolIcon name={tool.icon} />
      </span>
      <div>
        <h3>
          <Link to={toolPath}>{tool.name}</Link>
        </h3>
        <p>{tool.tagline}</p>
      </div>
      <div className="pill-row">
        <span className="badge badge--accent">
          {content.ui[tool.status]}
        </span>
        <span className="badge">{content.ui.clientSide}</span>
      </div>
      <Link className="link-arrow" to={toolPath}>
        {content.ui.openTool}
      </Link>
    </article>
  );
}
