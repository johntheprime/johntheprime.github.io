import { useEffect, useId, useState } from "react";
import CropBox from "../../components/CropBox";
import ToolShell from "../../components/ToolShell";
import { getToolBySlug } from "../../data/tools";
import { interpolate, localizeTool } from "../../i18n";
import { useLocale } from "../../i18n/locale-context";
import { downloadBlob } from "../../lib/download";
import { formatBytes } from "../../lib/format";
import {
  CROP_ASPECTS,
  INPUT_TYPES,
  OUTPUT_FORMATS,
  anchorPoint,
  applyAspect,
  buildOutputName,
  fitDimensions,
  getContrastColor,
  getOutputFormat,
  getTextFontSize,
  resolveCrop,
  validateImageFile,
} from "../../lib/image";

const FULL_CROP = { x: 0, y: 0, w: 1, h: 1 };

const DEFAULT_TEXT = {
  value: "",
  size: 6,
  color: "#ffffff",
  outline: true,
  position: "bottom-center",
};

const RESIZE_OPTIONS = [0, 2560, 1920, 1280, 800];
const ASPECT_OPTIONS = ["free", "square", "fourThree", "wide"];
const POSITION_OPTIONS = [
  ["top-left", "topLeft"],
  ["top-center", "topCenter"],
  ["top-right", "topRight"],
  ["middle-left", "middleLeft"],
  ["center", "center"],
  ["middle-right", "middleRight"],
  ["bottom-left", "bottomLeft"],
  ["bottom-center", "bottomCenter"],
  ["bottom-right", "bottomRight"],
];

function loadImage(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();

    image.onload = () => resolve({ image, url });
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error("decode"));
    };
    image.src = url;
  });
}

function drawTextOverlay(context, text, width, height) {
  const value = text.value.trim();
  if (!value) return;

  const fontSize = getTextFontSize(height, text.size);
  const padding = Math.round(Math.min(width, height) * 0.04);
  const { x, y, textAlign, textBaseline } = anchorPoint(
    text.position,
    width,
    height,
    padding,
  );

  context.font = `600 ${fontSize}px ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif`;
  context.textAlign = textAlign;
  context.textBaseline = textBaseline;

  if (text.outline) {
    context.lineJoin = "round";
    context.lineWidth = Math.max(2, Math.round(fontSize * 0.1));
    context.strokeStyle = getContrastColor(text.color);
    context.strokeText(value, x, y);
  }

  context.fillStyle = text.color;
  context.fillText(value, x, y);
}

function validationMessage(error, copy) {
  if (!error) return "";
  if (error.code === "tooLarge") {
    return interpolate(copy.errors.tooLarge, { limit: error.params.limit });
  }
  return copy.errors[error.code] ?? copy.errors.decode;
}

export default function ImageCompressor() {
  const { content } = useLocale();
  const copy = content.image;
  const tool = localizeTool(getToolBySlug("image-compressor"), content);

  const fileId = useId();
  const formatId = useId();
  const qualityId = useId();
  const resizeId = useId();
  const aspectId = useId();
  const cropHeadingId = useId();
  const cropHintId = useId();
  const textHeadingId = useId();
  const textId = useId();
  const textSizeId = useId();
  const textColorId = useId();
  const positionId = useId();

  const [source, setSource] = useState(null);
  const [crop, setCrop] = useState(FULL_CROP);
  const [aspect, setAspect] = useState("free");
  const [cropEnabled, setCropEnabled] = useState(false);
  const [format, setFormat] = useState("webp");
  const [quality, setQuality] = useState(80);
  const [maxDimension, setMaxDimension] = useState(0);
  const [textEnabled, setTextEnabled] = useState(false);
  const [text, setText] = useState(DEFAULT_TEXT);
  const [output, setOutput] = useState(null);
  const [busy, setBusy] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");
  const [encodeError, setEncodeError] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    if (!source?.url) return undefined;
    return () => URL.revokeObjectURL(source.url);
  }, [source]);

  useEffect(() => {
    if (!source) {
      setOutput(null);
      setBusy(false);
      return undefined;
    }

    let cancelled = false;
    let objectUrl = null;

    setBusy(true);
    setOutput(null);
    const timer = window.setTimeout(() => {
      const activeCrop = cropEnabled ? crop : FULL_CROP;
      const rect = resolveCrop(activeCrop, source.width, source.height);
      const fitted = fitDimensions(rect.width, rect.height, maxDimension || null);
      const canvas = document.createElement("canvas");
      canvas.width = fitted.width;
      canvas.height = fitted.height;
      const context = canvas.getContext("2d");

      if (!context) {
        setBusy(false);
        setEncodeError(
          interpolate(copy.errors.encode, { format: copy.formats[format] }),
        );
        return;
      }

      context.imageSmoothingEnabled = true;
      context.imageSmoothingQuality = "high";
      context.drawImage(
        source.image,
        rect.x,
        rect.y,
        rect.width,
        rect.height,
        0,
        0,
        fitted.width,
        fitted.height,
      );

      if (textEnabled) {
        drawTextOverlay(context, text, fitted.width, fitted.height);
      }

      const formatInfo = getOutputFormat(format);
      const qualityValue = formatInfo.quality ? quality / 100 : undefined;

      canvas.toBlob(
        (blob) => {
          if (cancelled) return;
          setBusy(false);

          if (!blob) {
            setOutput(null);
            setEncodeError(
              interpolate(copy.errors.encode, {
                format: copy.formats[format],
              }),
            );
            return;
          }

          objectUrl = URL.createObjectURL(blob);
          setOutput({
            blob,
            url: objectUrl,
            width: fitted.width,
            height: fitted.height,
          });
          setEncodeError("");
        },
        `image/${format}`,
        qualityValue,
      );
    }, 80);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
      if (objectUrl) URL.revokeObjectURL(objectUrl);
    };
  }, [
    source,
    crop,
    cropEnabled,
    format,
    quality,
    maxDimension,
    textEnabled,
    text,
    copy,
  ]);

  const acceptFile = async (file) => {
    if (!file) return;

    const validationError = validateImageFile({
      type: file.type,
      size: file.size,
    });

    if (validationError) {
      setError(validationMessage(validationError, copy));
      setStatus("");
      return;
    }

    try {
      const loaded = await loadImage(file);
      setSource({
        url: loaded.url,
        image: loaded.image,
        width: loaded.image.naturalWidth,
        height: loaded.image.naturalHeight,
        name: file.name,
        size: file.size,
      });
      setCrop(FULL_CROP);
      setAspect("free");
      setCropEnabled(false);
      setText(DEFAULT_TEXT);
      setTextEnabled(false);
      setOutput(null);
      setError("");
      setEncodeError("");
      setStatus("");
    } catch {
      setError(copy.errors.decode);
    }
  };

  const resetCrop = () => {
    setCrop(FULL_CROP);
    setAspect("free");
  };

  const handleAspectChange = (event) => {
    const nextAspect = event.target.value;
    setAspect(nextAspect);
    if (source) {
      setCrop((current) =>
        applyAspect(
          current,
          CROP_ASPECTS[nextAspect],
          source.width,
          source.height,
        ),
      );
    }
  };

  const handleDownload = () => {
    if (!output || !source) return;
    downloadBlob(output.blob, buildOutputName(source.name, format));
    setStatus(copy.statusDownloaded);
  };

  const formatInfo = getOutputFormat(format);
  const ratio =
    output && source?.size
      ? Math.round((1 - output.blob.size / source.size) * 100)
      : 0;
  const savings =
    ratio > 0
      ? interpolate(copy.smaller, { percent: ratio })
      : ratio < 0
        ? interpolate(copy.larger, { percent: Math.abs(ratio) })
        : "";

  return (
    <ToolShell tool={tool} copy={copy}>
      <section
        className="card tool-widget"
        aria-labelledby="image-widget-title"
      >
        <h2 id="image-widget-title">{copy.widgetTitle}</h2>

        <div
          className={`image-drop${dragging ? " is-dragging" : ""}`}
          onDragOver={(event) => {
            event.preventDefault();
            setDragging(true);
          }}
          onDragLeave={() => setDragging(false)}
          onDrop={(event) => {
            event.preventDefault();
            setDragging(false);
            acceptFile(event.dataTransfer.files?.[0]);
          }}
        >
          <input
            id={fileId}
            className="sr-only"
            type="file"
            accept={INPUT_TYPES.join(",")}
            onChange={(event) => {
              acceptFile(event.target.files?.[0]);
              event.target.value = "";
            }}
          />
          <label
            className="button button--ghost button--small"
            htmlFor={fileId}
          >
            {source ? copy.replaceFile : copy.chooseFile}
          </label>
          <p className="field__hint">{copy.dropHint}</p>
        </div>

        {error && (
          <p className="form-error" role="status">
            {error}
          </p>
        )}

        {source && (
          <p className="image-meta">
            {source.name} ·{" "}
            {interpolate(copy.sourceMeta, {
              width: source.width,
              height: source.height,
              size: formatBytes(source.size),
            })}
          </p>
        )}

        <div className="image-preview">
          {source ? (
            cropEnabled ? (
              <div className="image-preview__stage">
                <img src={source.url} alt={copy.previewAlt} />
                <CropBox
                  crop={crop}
                  onChange={setCrop}
                  aspect={CROP_ASPECTS[aspect]}
                  imageWidth={source.width}
                  imageHeight={source.height}
                  label={interpolate(copy.cropLabel, {
                    width: Math.round(crop.w * 100),
                    height: Math.round(crop.h * 100),
                    x: Math.round(crop.x * 100),
                    y: Math.round(crop.y * 100),
                  })}
                  hintId={cropHintId}
                />
              </div>
            ) : (
              <img
                className="image-preview__result"
                src={output?.url ?? source.url}
                alt={copy.previewAlt}
              />
            )
          ) : (
            <p className="empty-state" style={{ margin: 0 }}>
              {copy.emptyPreview}
            </p>
          )}
        </div>

        <div className="options-grid">
          <div className="field">
            <label htmlFor={formatId}>{copy.formatLabel}</label>
            <select
              id={formatId}
              className="select"
              value={format}
              onChange={(event) => {
                setFormat(event.target.value);
                setStatus("");
              }}
            >
              {OUTPUT_FORMATS.map((option) => (
                <option key={option.id} value={option.id}>
                  {copy.formats[option.id]}
                </option>
              ))}
            </select>
          </div>

          <div className="field">
            <label htmlFor={resizeId}>{copy.resizeLabel}</label>
            <select
              id={resizeId}
              className="select"
              value={maxDimension}
              onChange={(event) => setMaxDimension(Number(event.target.value))}
            >
              {RESIZE_OPTIONS.map((dimension) => (
                <option key={dimension} value={dimension}>
                  {dimension === 0
                    ? copy.resizeOriginal
                    : interpolate(copy.resizeOption, { size: dimension })}
                </option>
              ))}
            </select>
            <span className="field__hint">{copy.resizeHint}</span>
          </div>
        </div>

        <div className="field">
          <label htmlFor={qualityId}>
            {interpolate(copy.qualityLabel, { quality })}
          </label>
          <input
            id={qualityId}
            type="range"
            min="10"
            max="100"
            step="5"
            value={quality}
            disabled={!formatInfo.quality}
            onChange={(event) => setQuality(Number(event.target.value))}
          />
          <span className="field__hint">{copy.qualityHint}</span>
        </div>

        <section className="image-section" aria-labelledby={cropHeadingId}>
          <h3 className="image-section__title" id={cropHeadingId}>
            {copy.cropHeading}
          </h3>
          <label className="checkbox">
            <input
              type="checkbox"
              checked={cropEnabled}
              onChange={(event) => {
                setCropEnabled(event.target.checked);
                setStatus("");
              }}
            />
            <span>{copy.cropToggle}</span>
          </label>

          {cropEnabled && (
            <>
              <div className="options-grid">
                <div className="field">
                  <label htmlFor={aspectId}>{copy.cropAspectLabel}</label>
                  <select
                    id={aspectId}
                    className="select"
                    value={aspect}
                    onChange={handleAspectChange}
                  >
                    {ASPECT_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {copy.aspects[option]}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="field image-section__action">
                  <button
                    type="button"
                    className="button button--ghost button--small"
                    onClick={resetCrop}
                  >
                    {copy.cropReset}
                  </button>
                </div>
              </div>
              <p className="field__hint" id={cropHintId}>
                {copy.cropHint}
              </p>
            </>
          )}
        </section>

        <section className="image-section" aria-labelledby={textHeadingId}>
          <h3 className="image-section__title" id={textHeadingId}>
            {copy.textHeading}
          </h3>
          <label className="checkbox">
            <input
              type="checkbox"
              checked={textEnabled}
              onChange={(event) => {
                setTextEnabled(event.target.checked);
                setStatus("");
              }}
            />
            <span>{copy.textToggle}</span>
          </label>

          {textEnabled && (
            <>
              <div className="field">
                <label htmlFor={textId}>{copy.textLabel}</label>
                <input
                  id={textId}
                  className="input"
                  type="text"
                  maxLength={120}
                  value={text.value}
                  placeholder={copy.textPlaceholder}
                  onChange={(event) =>
                    setText({ ...text, value: event.target.value })
                  }
                />
              </div>

              <div className="options-grid">
                <div className="field">
                  <label htmlFor={textSizeId}>
                    {interpolate(copy.textSizeLabel, { size: text.size })}
                  </label>
                  <input
                    id={textSizeId}
                    type="range"
                    min="2"
                    max="20"
                    step="1"
                    value={text.size}
                    onChange={(event) =>
                      setText({ ...text, size: Number(event.target.value) })
                    }
                  />
                </div>

                <div className="field">
                  <label htmlFor={textColorId}>
                    {copy.textColorLabel}
                  </label>
                  <input
                    id={textColorId}
                    className="image-color"
                    type="color"
                    value={text.color}
                    onChange={(event) =>
                      setText({ ...text, color: event.target.value })
                    }
                  />
                </div>

                <div className="field">
                  <label htmlFor={positionId}>{copy.textPositionLabel}</label>
                  <select
                    id={positionId}
                    className="select"
                    value={text.position}
                    onChange={(event) =>
                      setText({ ...text, position: event.target.value })
                    }
                  >
                    {POSITION_OPTIONS.map(([value, key]) => (
                      <option key={value} value={value}>
                        {copy.positions[key]}
                      </option>
                    ))}
                  </select>
                </div>

                <label className="checkbox image-section__action">
                  <input
                    type="checkbox"
                    checked={text.outline}
                    onChange={(event) =>
                      setText({ ...text, outline: event.target.checked })
                    }
                  />
                  <span>{copy.textOutline}</span>
                </label>
              </div>
            </>
          )}
        </section>

        {source && (
          <div className="image-output">
            <h3>{copy.outputTitle}</h3>
            {cropEnabled && output && (
              <img
                className="image-output__preview"
                src={output.url}
                alt={copy.previewAlt}
              />
            )}
            {output ? (
              <p className="image-meta">
                {interpolate(copy.result, {
                  width: output.width,
                  height: output.height,
                  size: formatBytes(output.blob.size),
                })}
                {savings ? ` ${savings}` : ""}
              </p>
            ) : (
              <p className="image-meta">
                {busy ? copy.rendering : copy.emptyPreview}
              </p>
            )}

            <div className="qr-actions">
              <button
                type="button"
                className="button button--primary"
                onClick={handleDownload}
                disabled={!output || busy}
              >
                {copy.download}
              </button>
            </div>
          </div>
        )}

        {encodeError && (
          <p className="form-error" role="status">
            {encodeError}
          </p>
        )}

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

        <h2>{copy.cropTitle}</h2>
        <p>{copy.cropBody}</p>

        <h2>{copy.textTitle}</h2>
        <p>{copy.textBody}</p>

        <h2>{copy.privacyTitle}</h2>
        <p>{copy.privacyBody}</p>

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
    </ToolShell>
  );
}
