import { formatBytes, formatDate } from "../lib/format";
import { ASSET_LABELS } from "../lib/release-assets";
import { getReleaseDetails } from "../lib/releases";

const PLATFORMS = {
  app: "Android",
  extension: "Chrome / Edge",
  library: "Android build",
};

export default function ReleaseCard({ project, compact = false }) {
  const { release, primary, secondary } = getReleaseDetails(project);
  const repoUrl = `https://github.com/${project.repo}`;

  return (
    <article
      className={`card release-card${compact ? " release-card--compact" : ""}`}
    >
      <div className="release-card__head">
        <div>
          <h3>{project.name}</h3>
          <p className="release-card__meta">
            {PLATFORMS[project.releaseKind] ?? project.category}
          </p>
        </div>
        {release &&
          (release.prerelease ? (
            <span className="badge badge--warn">Pre-release</span>
          ) : (
            <span className="badge badge--accent">Stable</span>
          ))}
      </div>

      {release ? (
        <>
          <p className="release-card__meta">
            {release.tag} ·{" "}
            <time dateTime={release.publishedAt.slice(0, 10)}>
              {formatDate(release.publishedAt.slice(0, 10))}
            </time>
          </p>

          <div className="release-card__assets">
            {primary ? (
              <a
                className="button button--primary button--small"
                href={primary.url}
                rel="noopener noreferrer"
              >
                Download {ASSET_LABELS[primary.kind]} ·{" "}
                {formatBytes(primary.size)}
              </a>
            ) : (
              <span className="notice">
                No packaged asset in this release. Build from source below.
              </span>
            )}

            {secondary.map((asset) => (
              <a
                className="button button--ghost button--small"
                href={asset.url}
                rel="noopener noreferrer"
                key={asset.name}
              >
                {ASSET_LABELS[asset.kind]} · {formatBytes(asset.size)}
              </a>
            ))}
          </div>
        </>
      ) : (
        <p className="release-card__meta">
          No packaged release yet. Clone the repository and follow its setup
          notes to install the extension from source.
        </p>
      )}

      <div className="release-card__links">
        {release && (
          <a href={release.url} target="_blank" rel="noopener noreferrer">
            Release notes ↗
          </a>
        )}
        <a
          href={`${repoUrl}/releases`}
          target="_blank"
          rel="noopener noreferrer"
        >
          All releases ↗
        </a>
        <a href={repoUrl} target="_blank" rel="noopener noreferrer">
          Source code ↗
        </a>
      </div>
    </article>
  );
}
