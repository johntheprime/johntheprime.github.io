import { useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";
import { getToolBySlug } from "../../data/tools";
import { interpolate, localizeTool } from "../../i18n";
import { useLocale } from "../../i18n/locale-context";
import { downloadBlob } from "../../lib/download";
import { QR_LEVELS, getQrByteLength, validateQrInput } from "../../lib/qr";

const DEFAULT_VALUE = "https://johntheprime.github.io/";
const DEFAULT_SIZE = 240;

function serializeSvg(svg) {
  const source = new XMLSerializer().serializeToString(svg);
  return `<?xml version="1.0" encoding="UTF-8"?>\n${source}`;
}

async function rasterizeSvg(svg, size) {
  const source = serializeSvg(svg);
  const blob = new Blob([source], { type: "image/svg+xml;charset=utf-8" });
  const url = URL.createObjectURL(blob);

  try {
    const image = new Image();
    await new Promise((resolve, reject) => {
      image.onload = resolve;
      image.onerror = reject;
      image.src = url;
    });

    const canvas = document.createElement("canvas");
    canvas.width = size;
    canvas.height = size;
    const context = canvas.getContext("2d");
    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, size, size);
    context.drawImage(image, 0, 0, size, size);

    return await new Promise((resolve) => {
      canvas.toBlob((png) => resolve(png), "image/png");
    });
  } finally {
    URL.revokeObjectURL(url);
  }
}

function formatValidation(error, copy) {
  if (!error) return "";
  if (error.code === "empty") return copy.validation.empty;

  if (error.code === "tooLong") {
    return interpolate(copy.validation.tooLong, {
      bytes: error.params.bytes,
      level: copy.levels[error.params.level],
      max: error.params.max,
    });
  }

  return "";
}

export default function QRGenerator() {
  const { content, path } = useLocale();
  const copy = content.qr;
  const tool = localizeTool(getToolBySlug("qr-generator"), content);
  const [value, setValue] = useState(DEFAULT_VALUE);
  const [level, setLevel] = useState("M");
  const [size, setSize] = useState(DEFAULT_SIZE);
  const [exportError, setExportError] = useState("");
  const [status, setStatus] = useState("");
  const svgRef = useRef(null);
  const textareaId = useId();
  const levelId = useId();
  const sizeId = useId();

  const byteLength = getQrByteLength(value);
  const validationError = formatValidation(
    validateQrInput(value, level),
    copy,
  );
  const canRender = !validationError;

  const handleDownloadSvg = () => {
    if (!svgRef.current) return;
    const svg = serializeSvg(svgRef.current);
    downloadBlob(
      new Blob([svg], { type: "image/svg+xml;charset=utf-8" }),
      "qr-code.svg",
    );
    setExportError("");
    setStatus(copy.statusSvg);
  };

  const handleDownloadPng = async () => {
    if (!svgRef.current) return;
    try {
      const png = await rasterizeSvg(svgRef.current, size * 2);
      if (!png) {
        setExportError(copy.exportError);
        return;
      }
      downloadBlob(png, "qr-code.png");
      setExportError("");
      setStatus(copy.statusPng);
    } catch {
      setExportError(copy.exportError);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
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
        <section className="card tool-widget" aria-labelledby="qr-widget-title">
          <h2 id="qr-widget-title">{copy.widgetTitle}</h2>

          <form className="form-grid" onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor={textareaId}>{copy.textLabel}</label>
              <textarea
                id={textareaId}
                className="textarea"
                value={value}
                onChange={(event) => {
                  setValue(event.target.value);
                  setStatus("");
                }}
                rows={4}
                spellCheck="false"
                aria-describedby={`${textareaId}-hint`}
              />
              <span className="field__hint" id={`${textareaId}-hint`}>
                {interpolate(copy.bytesUsed, {
                  count: byteLength,
                  unit: byteLength === 1 ? copy.byte : copy.bytes,
                })}
              </span>
            </div>

            <div className="options-grid">
              <div className="field">
                <label htmlFor={levelId}>{copy.levelLabel}</label>
                <select
                  id={levelId}
                  className="select"
                  value={level}
                  onChange={(event) => setLevel(event.target.value)}
                >
                  {QR_LEVELS.map((option) => (
                    <option key={option} value={option}>
                      {copy.levels[option]}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor={sizeId}>
                  {interpolate(copy.sizeLabel, { size })}
                </label>
                <input
                  id={sizeId}
                  type="range"
                  min="160"
                  max="480"
                  step="20"
                  value={size}
                  onChange={(event) => setSize(Number(event.target.value))}
                />
                <span className="field__hint">{copy.sizeHint}</span>
              </div>
            </div>

            {validationError && (
              <p className="form-error" role="status">
                {validationError}
              </p>
            )}
          </form>

          <div className="qr-preview">
            {canRender ? (
              <QRCodeSVG
                ref={svgRef}
                value={value}
                size={size}
                level={level}
                bgColor="#ffffff"
                fgColor="#101413"
                marginSize={2}
                title={copy.previewTitle}
              />
            ) : (
              <p className="empty-state" style={{ margin: 0 }}>
                {copy.emptyPreview}
              </p>
            )}
          </div>

          <div className="qr-actions">
            <button
              type="button"
              className="button button--primary"
              onClick={handleDownloadSvg}
              disabled={!canRender}
            >
              {copy.downloadSvg}
            </button>
            <button
              type="button"
              className="button button--ghost"
              onClick={handleDownloadPng}
              disabled={!canRender}
            >
              {copy.downloadPng}
            </button>
          </div>

          <p className="sr-only" role="status" aria-live="polite">
            {exportError || status}
          </p>
          {status && !exportError && (
            <p className="notice" style={{ marginTop: "0.9rem" }}>{status}</p>
          )}
          {exportError && (
            <p className="form-error" style={{ marginTop: "0.9rem" }}>
              {exportError}
            </p>
          )}
        </section>

        <div className="tool-copy">
          <h2>{copy.howTitle}</h2>
          <p>{copy.howBody}</p>

          <h2>{copy.levelTitle}</h2>
          <p>{copy.levelBody}</p>

          <h2>{copy.printTitle}</h2>
          <ul>
            {copy.printItems.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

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
