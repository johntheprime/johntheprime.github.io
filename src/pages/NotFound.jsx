import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="container not-found">
      <div>
        <p className="not-found__code">404</p>
        <h1>This page does not exist.</h1>
        <p>
          The link may be old, or the page may have moved. Try the home page or
          the project and tool indexes.
        </p>
        <div className="not-found__actions">
          <Link className="button button--primary" to="/">
            Back home
          </Link>
          <Link className="button button--ghost" to="/tools/">
            Browse tools
          </Link>
        </div>
      </div>
    </div>
  );
}
