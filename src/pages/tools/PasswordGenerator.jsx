import { useEffect, useId, useState } from "react";
import { Link } from "react-router-dom";
import { getToolBySlug } from "../../data/tools";
import { interpolate, localizeTool } from "../../i18n";
import { useLocale } from "../../i18n/locale-context";
import {
  estimateEntropy,
  generatePassword,
  getStrength,
} from "../../lib/password";

const DEFAULT_OPTIONS = {
  length: 20,
  lowercase: true,
  uppercase: true,
  numbers: true,
  symbols: true,
  excludeAmbiguous: true,
};

const TOGGLE_KEYS = ["lowercase", "uppercase", "numbers", "symbols"];

function errorMessage(error, copy) {
  return error.code === "noCharacterSet" ? copy.errorNoSet : error.message;
}

export default function PasswordGenerator() {
  const { content, path } = useLocale();
  const copy = content.password;
  const tool = localizeTool(getToolBySlug("password-generator"), content);
  const [options, setOptions] = useState(DEFAULT_OPTIONS);
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");
  const lengthId = useId();

  useEffect(() => {
    try {
      setPassword(generatePassword(options));
      setError("");
    } catch (generationError) {
      setPassword("");
      setError(errorMessage(generationError, copy));
    }
    setStatus("");
  }, [options, copy]);

  const entropy = estimateEntropy(options);
  const strength = getStrength(entropy);

  const updateOption = (key, value) => {
    setOptions((current) => ({ ...current, [key]: value }));
  };

  const regenerate = () => {
    try {
      setPassword(generatePassword(options));
      setError("");
      setStatus(copy.newPassword);
    } catch (generationError) {
      setPassword("");
      setError(errorMessage(generationError, copy));
    }
  };

  const copyPassword = async () => {
    if (!password) return;

    try {
      await navigator.clipboard.writeText(password);
      setStatus(copy.copied);
    } catch {
      setStatus(copy.copyError);
    }
  };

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

      <div className="tool-layout">
        <section
          className="card tool-widget"
          aria-labelledby="password-widget-title"
        >
          <h2 id="password-widget-title">{copy.widgetTitle}</h2>

          <div className="output password-output">
            <span className="output__value" aria-live="polite">
              {password || copy.outputEmpty}
            </span>
            <button
              type="button"
              className="button button--ghost button--small"
              onClick={copyPassword}
              disabled={!password}
            >
              {copy.copy}
            </button>
          </div>

          <div className="strength">
            <div className="strength__track" aria-hidden="true">
              <div
                className="strength__bar"
                style={{ width: `${strength.percent}%` }}
              />
            </div>
            <div className="strength__label">
              <span>{copy.strengthLevels[strength.key]}</span>
              <span>{interpolate(copy.entropy, { bits: entropy })}</span>
            </div>
          </div>

          <div className="form-grid" style={{ marginTop: "1.2rem" }}>
            <div className="field">
              <label htmlFor={lengthId}>
                {interpolate(copy.lengthLabel, { length: options.length })}
              </label>
              <input
                id={lengthId}
                type="range"
                min="8"
                max="64"
                step="1"
                value={options.length}
                onChange={(event) =>
                  updateOption("length", Number(event.target.value))
                }
              />
              <span className="field__hint">{copy.lengthHint}</span>
            </div>

            <div className="options-grid">
              {TOGGLE_KEYS.map((key) => (
                <label className="checkbox" key={key}>
                  <input
                    type="checkbox"
                    checked={options[key]}
                    onChange={(event) =>
                      updateOption(key, event.target.checked)
                    }
                  />
                  <span>{copy.toggles[key]}</span>
                </label>
              ))}
            </div>

            <label className="checkbox">
              <input
                type="checkbox"
                checked={options.excludeAmbiguous}
                onChange={(event) =>
                  updateOption("excludeAmbiguous", event.target.checked)
                }
              />
              <span>{copy.excludeAmbiguous}</span>
            </label>

            {error && <p className="form-error">{error}</p>}

            <div>
              <button
                type="button"
                className="button button--primary"
                onClick={regenerate}
                disabled={Boolean(error)}
              >
                {copy.regenerate}
              </button>
            </div>
          </div>

          <p className="sr-only" role="status" aria-live="polite">
            {status}
          </p>
          {status && (
            <p className="notice" style={{ marginTop: "0.9rem" }}>
              {status}
            </p>
          )}
        </section>

        <div className="tool-copy">
          <h2>{copy.howTitle}</h2>
          <p>{copy.howBody}</p>

          <h2>{copy.strengthTitle}</h2>
          <p>{copy.strengthBody}</p>

          <h2>{copy.managerTitle}</h2>
          <p>{copy.managerBody}</p>

          <h2>{copy.questionsTitle}</h2>
          <div className="faq">
            {tool.faqs.map((faq) => (
              <details key={faq.question}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
