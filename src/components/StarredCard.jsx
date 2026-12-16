import { interpolate } from "../i18n";
import { useLocale } from "../i18n/locale-context";
import { formatDate } from "../lib/format";
import { formatStarCount, languageColor } from "../lib/starred";

export default function StarredCard({ repo }) {
  const { content, locale } = useLocale();
  const stars = formatStarCount(repo.stars, locale.intl);
  const starredOn = repo.starredAt
    ? formatDate(repo.starredAt.slice(0, 10), locale.intl)
    : null;
  const githubLabel = interpolate(content.ui.projectOnGithub, {
    name: repo.name,
  });

  return (
    <article className="card starred-card">
      <div className="starred-card__top">
        <span
          className="language-dot"
          style={{ "--dot": languageColor(repo.language) }}
          aria-hidden="true"
        />
        <span>{repo.language ?? content.ui.notSpecified}</span>
        <span className="starred-card__stars">
          <span aria-hidden="true">★ {stars}</span>
          <span className="sr-only">
            {interpolate(content.ui.starsLabel, { count: stars })}
          </span>
        </span>
      </div>

      <h3>
        <a
          href={repo.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={githubLabel}
        >
          {repo.name}
        </a>
      </h3>
      <p className="starred-card__desc">
        {repo.description || repo.fullName}
      </p>

      <div className="starred-card__footer">
        {starredOn && (
          <time dateTime={repo.starredAt}>
            {interpolate(content.ui.starredOn, { date: starredOn })}
          </time>
        )}
        <a
          href={repo.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={githubLabel}
        >
          {content.ui.github}
        </a>
      </div>
    </article>
  );
}
