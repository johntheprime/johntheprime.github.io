import { useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { QRCodeSVG } from "qrcode.react";
import { getToolBySlug } from "../../data/tools";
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

export default function QRGenerator() {
  const tool = getToolBySlug("qr-generator");
  const [value, setValue] = useState(DEFAULT_VALUE);
  const [level, setLevel] = useState("M");
  const [size, setSize] = useState(DEFAULT_SIZE);
  const [error, setError] = useState(null);
  const [status, setStatus] = useState("");
  const svgRef = useRef(null);
  const textareaId = useId();
  const levelId = useId();
  const sizeId = useId();

  const byteLength = getQrByteLength(value);
  const validationError = validateQrInput(value, level);
  const canRender = !validationError;

  const handleDownloadSvg = () => {
    if (!svgRef.current) return;
    const svg = serializeSvg(svgRef.current);
    downloadBlob(
      new Blob([svg], { type: "image/svg+xml;charset=utf-8" }),
      "qr-code.svg",
    );
    setError(null);
    setStatus("SVG downloaded.");
  };

  const handleDownloadPng = async () => {
    if (!svgRef.current) return;
    try {
      const png = await rasterizeSvg(svgRef.current, size * 2);
      if (!png) {
        setError("Could not export a PNG in this browser. Try the SVG download.");
        return;
      }
      downloadBlob(png, "qr-code.png");
      setError(null);
      setStatus("PNG downloaded.");
    } catch {
      setError("Could not export a PNG in this browser. Try the SVG download.");
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setError(validationError);
  };

  return (
    <div className="container tool-page">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span aria-hidden="true">/</span>
        <Link to="/tools/">Tools</Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page">QR Code Generator</span>
      </nav>

      <header className="page-intro">
        <p className="eyebrow">Web tool</p>
        <h1>QR Code Generator</h1>
        <p>
          Encode a URL or short message into a static QR code. Everything is
          generated in this browser tab, and you can download the result as an
          SVG or PNG.
        </p>
      </header>

      <div className="tool-layout">
        <section className="card tool-widget" aria-labelledby="qr-widget-title">
          <h2 id="qr-widget-title">Create a QR code</h2>

          <form className="form-grid" onSubmit={handleSubmit} noValidate>
            <div className="field">
              <label htmlFor={textareaId}>Text or URL</label>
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
                {byteLength} {byteLength === 1 ? "byte" : "bytes"} used. A
                static QR code keeps working without a redirect service.
              </span>
            </div>

            <div className="options-grid">
              <div className="field">
                <label htmlFor={levelId}>Error correction</label>
                <select
                  id={levelId}
                  className="select"
                  value={level}
                  onChange={(event) => setLevel(event.target.value)}
                >
                  {QR_LEVELS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="field">
                <label htmlFor={sizeId}>Size: {size}px</label>
                <input
                  id={sizeId}
                  type="range"
                  min="160"
                  max="480"
                  step="20"
                  value={size}
                  onChange={(event) => setSize(Number(event.target.value))}
                />
                <span className="field__hint">
                  Larger sizes are easier to print and scan.
                </span>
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
                title="QR code for the entered text"
              />
            ) : (
              <p className="empty-state" style={{ margin: 0 }}>
                Enter text that fits the selected error-correction level to see
                a preview.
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
              Download SVG
            </button>
            <button
              type="button"
              className="button button--ghost"
              onClick={handleDownloadPng}
              disabled={!canRender}
            >
              Download PNG
            </button>
          </div>

          <p className="sr-only" role="status" aria-live="polite">
            {error ?? status}
          </p>
          {status && <p className="notice" style={{ marginTop: "0.9rem" }}>{status}</p>}
        </section>

        <div className="tool-copy">
          <h2>How this works</h2>
          <p>
            This page uses a local JavaScript QR encoder. Your text is never
            uploaded, logged, or sent to a third-party service. The generated
            code is static: the data is stored directly in the pattern, so it
            does not depend on this site staying online.
          </p>

          <h2>Choosing an error-correction level</h2>
          <p>
            Higher levels keep the code readable when it is partially covered,
            dirty, or printed small, but they reduce how much text fits. Medium
            is a good default; high suits codes printed on packaging or used in
            less controlled conditions.
          </p>

          <h2>Tips for printing</h2>
          <ul>
            <li>Keep a clear quiet zone around the code.</li>
            <li>Prefer dark modules on a light background.</li>
            <li>Download the SVG when you need scalable print quality.</li>
            <li>Test the printed code with the phone you expect to use.</li>
          </ul>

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
