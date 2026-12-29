import { formatBytes, formatDate } from "../lib/format";
import { getReleaseDetails } from "../lib/releases";
import { getAssetArch } from "../lib/release-assets";
import { interpolate } from "../i18n";
import { useLocale } from "../i18n/locale-context";

const PLATFORM_KEYS = {
  app: "platformApp",
  extension: "platformExtension",
  library: "platformLibrary",
};

export default function ReleaseCard({ download, compact = false }) {
  const { locale, content } = useLocale();
  const { release, primary, secondary } = getReleaseDetails(download);
  const repoUrl = `https://github.com/${download.repo}`;
  const platform = content.ui[PLATFORM_KEYS[download.kind]];

  const assetLabel = (asset) => {
    const label = content.ui.assetLabels[asset.kind] ?? content.ui.assetLabels.other;
    const arch = getAssetArch(asset.name);
    return arch ? `${label} (${arch})` : label;
  };

  return (
    <article
      className={`card release-card${compact ? " release-card--compact" : ""}`}
    >
      <div className="release-card__head">
        <div>
          <h3>{download.name}</h3>
          <p className="release-card__meta">{platform}</p>
        </div>
        {release &&
          (release.prerelease ? (
            <span className="badge badge--warn">{content.ui.prerelease}</span>
          ) : (
            <span className="badge badge--accent">{content.ui.stable}</span>
          ))}
      </div>

      {release ? (
        <>
          <p className="release-card__meta">
            {release.tag} ·{" "}
            <time dateTime={release.publishedAt.slice(0, 10)}>
              {formatDate(release.publishedAt.slice(0, 10), locale.intl)}
            </time>
          </p>

          <div className="release-card__assets">
            {primary ? (
              <a
                className="button button--primary button--small"
                href={primary.url}
                rel="noopener noreferrer"
              >
                {interpolate(content.ui.downloadAsset, {
                  asset: assetLabel(primary),
                })}{" "}
                · {formatBytes(primary.size)}
              </a>
            ) : (
              <span className="notice">{content.ui.noPackagedAsset}</span>
            )}

            {secondary.map((asset) => (
              <a
                className="button button--ghost button--small"
                href={asset.url}
                rel="noopener noreferrer"
                key={asset.name}
              >
                {assetLabel(asset)} ·{" "}
                {formatBytes(asset.size)}
              </a>
            ))}
          </div>
        </>
      ) : (
        <p className="release-card__meta">{content.ui.noReleaseYet}</p>
      )}

      <div className="release-card__links">
        {release && (
          <a href={release.url} target="_blank" rel="noopener noreferrer">
            {content.ui.releaseNotes}
          </a>
        )}
        <a
          href={`${repoUrl}/releases`}
          target="_blank"
          rel="noopener noreferrer"
        >
          {content.ui.allReleases}
        </a>
        <a href={repoUrl} target="_blank" rel="noopener noreferrer">
          {content.ui.sourceCode}
        </a>
      </div>
    </article>
  );
}
