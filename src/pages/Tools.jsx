import { site } from "../data/site";

export default function Tools() {
  return (
    <div className="container tools-page">
      <header className="page-intro">
        <p className="eyebrow">Tools</p>
        <h1>Small utilities that run in your browser.</h1>
        <p>
          No accounts, no uploads, and no server round-trips. The QR code and
          password generators are being added next.
        </p>
      </header>

      <div className="card empty-state">
        <p>
          Tools are in progress. Follow the repository on{" "}
          <a href={site.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>{" "}
          to see them land.
        </p>
      </div>
    </div>
  );
}
