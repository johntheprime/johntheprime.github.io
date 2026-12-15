import { useEffect, useId, useState } from "react";
import { Link } from "react-router-dom";
import { getToolBySlug } from "../../data/tools";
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

const TOGGLES = [
  { key: "lowercase", label: "Lowercase (a–z)" },
  { key: "uppercase", label: "Uppercase (A–Z)" },
  { key: "numbers", label: "Numbers (0–9)" },
  { key: "symbols", label: "Symbols (!@#$…)" },
];

export default function PasswordGenerator() {
  const tool = getToolBySlug("password-generator");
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
      setError(generationError.message);
    }
    setStatus("");
  }, [options]);

  const entropy = estimateEntropy(options);
  const strength = getStrength(entropy);

  const updateOption = (key, value) => {
    setOptions((current) => ({ ...current, [key]: value }));
  };

  const regenerate = () => {
    try {
      setPassword(generatePassword(options));
      setError("");
      setStatus("New password generated.");
    } catch (generationError) {
      setPassword("");
      setError(generationError.message);
    }
  };

  const copyPassword = async () => {
    if (!password) return;

    try {
      await navigator.clipboard.writeText(password);
      setStatus("Password copied to the clipboard.");
    } catch {
      setStatus("Could not copy automatically. Select the password and copy it.");
    }
  };

  return (
    <div className="container tool-page">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link to="/tools/">Tools</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">Password Generator</span>
      </nav>

      <header className="page-intro">
        <p className="eyebrow">Web tool</p>
        <h1>Password Generator</h1>
        <p>
          Create a random password with the browser&apos;s cryptographic
          generator. Choose the length and characters, then copy it straight
          into your password manager. Nothing is stored or transmitted.
        </p>
      </header>

      <div className="tool-layout">
        <section
          className="card tool-widget"
          aria-labelledby="password-widget-title"
        >
          <h2 id="password-widget-title">Generate a password</h2>

          <div className="output password-output">
            <span className="output__value" aria-live="polite">
              {password || "Select at least one character set."}
            </span>
            <button
              type="button"
              className="button button--ghost button--small"
              onClick={copyPassword}
              disabled={!password}
            >
              Copy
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
              <span>{strength.label}</span>
              <span>{entropy} bits of entropy</span>
            </div>
          </div>

          <div className="form-grid" style={{ marginTop: "1.2rem" }}>
            <div className="field">
              <label htmlFor={lengthId}>Length: {options.length}</label>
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
              <span className="field__hint">
                Longer passwords are harder to guess. 16–24 characters is a
                strong default.
              </span>
            </div>

            <div className="options-grid">
              {TOGGLES.map((toggle) => (
                <label className="checkbox" key={toggle.key}>
                  <input
                    type="checkbox"
                    checked={options[toggle.key]}
                    onChange={(event) =>
                      updateOption(toggle.key, event.target.checked)
                    }
                  />
                  <span>{toggle.label}</span>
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
              <span>Exclude ambiguous characters (I, l, 1, O, 0, o)</span>
            </label>

            {error && <p className="form-error">{error}</p>}

            <div>
              <button
                type="button"
                className="button button--primary"
                onClick={regenerate}
                disabled={Boolean(error)}
              >
                Generate another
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
          <h2>How this works</h2>
          <p>
            Characters are chosen with <code>crypto.getRandomValues</code>,
            not <code>Math.random</code>. The generator makes sure at least one
            character from every selected set appears, then shuffles the
            result. The password never leaves this tab, and reloading the page
            discards it.
          </p>

          <h2>What the strength bar means</h2>
          <p>
            The estimate is based on the number of possible characters raised
            to the password length, measured in bits. It is a guide, not a
            guarantee: a reused password or one exposed in a breach is weak no
            matter how long it is.
          </p>

          <h2>Use a password manager</h2>
          <p>
            The safest workflow is to generate one unique password per account
            and let a password manager remember it. Reusing passwords means a
            single breach can unlock several accounts.
          </p>

          <h2>Questions</h2>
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
