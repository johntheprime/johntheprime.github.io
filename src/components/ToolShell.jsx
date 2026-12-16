import { Link } from "react-router-dom";
import { useLocale } from "../i18n/locale-context";

/**
 * Shared frame for tool pages: breadcrumbs, page intro, and the two-column
 * widget/copy layout. `children` must provide both columns in order.
 */
export default function ToolShell({ tool, copy, children }) {
  const { content, path } = useLocale();

  return (
    <div className="container tool-page">
      <nav className="breadcrumbs" aria-label={content.ui.breadcrumb}>
        <Link to={path("/")}>{content.nav.home}</Link>
        <span aria-hidden="true">/</span>
        <Link to={path("/tools/")}>{content.nav.tools}</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">{tool.name}</span>
      </nav>

      <header className="page-intro">
        <p className="eyebrow">{copy.eyebrow}</p>
        <h1>{tool.name}</h1>
        <p>{copy.lede}</p>
      </header>

      <div className="tool-layout">{children}</div>
    </div>
  );
}
