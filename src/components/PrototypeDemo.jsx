import { useState } from "react";
import { interpolate } from "../i18n";
import { useLocale } from "../i18n/locale-context";
import { getPrototypeAssetPath } from "../lib/prototypes";

export default function PrototypeDemo({ project }) {
  const { content } = useLocale();
  const copy = content.ui;
  const [launched, setLaunched] = useState(false);
  const prototypePath = getPrototypeAssetPath(project.slug);

  return (
    <section
      className="section project-prototype"
      aria-labelledby="project-prototype-title"
    >
      <div className="section-head">
        <div>
          <p className="eyebrow">{copy.prototypeEyebrow}</p>
          <h2 id="project-prototype-title">
            {interpolate(copy.prototypeTitle, { name: project.name })}
          </h2>
          <p>{copy.prototypeBody}</p>
        </div>
        <div className="section-head__action project-prototype__actions">
          {!launched && (
            <button
              type="button"
              className="button button--primary"
              onClick={() => setLaunched(true)}
            >
              {copy.prototypeLaunch}
            </button>
          )}
          <a
            className="button button--ghost"
            href={prototypePath}
            target="_blank"
            rel="noopener noreferrer"
          >
            {copy.prototypeOpenStandalone}
          </a>
        </div>
      </div>

      {launched && (
        <div className="prototype-frame">
          <iframe
            src={prototypePath}
            title={interpolate(copy.prototypeFrameTitle, {
              name: project.name,
            })}
            sandbox="allow-scripts allow-forms allow-modals"
            loading="lazy"
          />
        </div>
      )}
    </section>
  );
}
