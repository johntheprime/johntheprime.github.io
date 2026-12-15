import { Link } from "react-router-dom";
import { useLocale } from "../i18n/locale-context";

export default function NotFound() {
  const { content, path } = useLocale();
  const copy = content.notFound;

  return (
    <div className="container not-found">
      <div>
        <p className="not-found__code">{copy.code}</p>
        <h1>{copy.title}</h1>
        <p>{copy.body}</p>
        <div className="not-found__actions">
          <Link className="button button--primary" to={path("/")}>
            {copy.backHome}
          </Link>
          <Link className="button button--ghost" to={path("/tools/")}>
            {copy.browseTools}
          </Link>
        </div>
      </div>
    </div>
  );
}
