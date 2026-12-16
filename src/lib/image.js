/**
 * Pure image-editing helpers for the image compressor.
 *
 * Crop coordinates are normalized to the source image (`0..1`), so the same
 * crop survives resizing and preview scaling. Nothing here touches the DOM.
 */

export const MAX_FILE_BYTES = 30 * 1024 * 1024;
export const MAX_FILE_MEGABYTES = 30;
export const MIN_CROP = 0.05;

export const INPUT_TYPES = [
  "image/png",
  "image/jpeg",
  "image/webp",
  "image/gif",
  "image/avif",
];

export const OUTPUT_FORMATS = [
  { id: "webp", extension: "webp", quality: true },
  { id: "jpeg", extension: "jpg", quality: true },
  { id: "png", extension: "png", quality: false },
];

export const CROP_ASPECTS = {
  free: null,
  square: 1,
  fourThree: 4 / 3,
  wide: 16 / 9,
};

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

export function validateImageFile({ type, size } = {}) {
  if (!INPUT_TYPES.includes(type)) {
    return { code: "unsupported" };
  }

  if (Number(size) > MAX_FILE_BYTES) {
    return { code: "tooLarge", params: { limit: MAX_FILE_MEGABYTES } };
  }

  return null;
}

export function getOutputFormat(id) {
  return OUTPUT_FORMATS.find((format) => format.id === id) ?? OUTPUT_FORMATS[0];
}

export function clampCrop(crop, min = MIN_CROP) {
  const w = clamp(crop.w, min, 1);
  const h = clamp(crop.h, min, 1);

  return {
    w,
    h,
    x: clamp(crop.x, 0, 1 - w),
    y: clamp(crop.y, 0, 1 - h),
  };
}

export function resolveCrop(crop, imageWidth, imageHeight) {
  const safe = clampCrop(crop);
  const x = Math.round(safe.x * imageWidth);
  const y = Math.round(safe.y * imageHeight);

  return {
    x,
    y,
    width: Math.max(1, Math.min(imageWidth - x, Math.round(safe.w * imageWidth))),
    height: Math.max(
      1,
      Math.min(imageHeight - y, Math.round(safe.h * imageHeight)),
    ),
  };
}

export function moveCrop(crop, dx, dy) {
  const safe = clampCrop(crop);

  return {
    ...safe,
    x: clamp(safe.x + dx, 0, 1 - safe.w),
    y: clamp(safe.y + dy, 0, 1 - safe.h),
  };
}

/**
 * Resizes a crop from one corner handle while the opposite corner stays put.
 * `pointer` is the normalized drag position. When `aspect` (pixel width/height)
 * is set, the resulting box keeps that aspect ratio in source pixels.
 */
export function resizeCropFromHandle(
  crop,
  handle,
  pointer,
  { aspect = null, imageWidth, imageHeight, min = MIN_CROP } = {},
) {
  const safe = clampCrop(crop, min);
  const right = safe.x + safe.w;
  const bottom = safe.y + safe.h;

  const anchorX = handle.includes("w") ? right : safe.x;
  const anchorY = handle.includes("n") ? bottom : safe.y;
  const directionX = handle.includes("e") ? 1 : -1;
  const directionY = handle.includes("s") ? 1 : -1;

  const px = clamp(pointer.x, 0, 1);
  const py = clamp(pointer.y, 0, 1);
  const maxW = (directionX > 0 ? 1 - anchorX : anchorX) || min;
  const maxH = (directionY > 0 ? 1 - anchorY : anchorY) || min;

  let w = clamp(Math.abs(px - anchorX), min, maxW);
  let h = clamp(Math.abs(py - anchorY), min, maxH);

  if (aspect && imageWidth && imageHeight) {
    const normalizedAspect = aspect * (imageHeight / imageWidth);

    w = Math.max(w, h * normalizedAspect);
    h = w / normalizedAspect;
    if (w > maxW) {
      w = maxW;
      h = w / normalizedAspect;
    }
    if (h > maxH) {
      h = maxH;
      w = h * normalizedAspect;
    }
    w = clamp(w, min, maxW);
    h = clamp(h, min, maxH);
  }

  const x = directionX > 0 ? anchorX : anchorX - w;
  const y = directionY > 0 ? anchorY : anchorY - h;

  return clampCrop({ x, y, w, h }, min);
}

/** Fits a crop around its center to the requested pixel aspect ratio. */
export function applyAspect(crop, aspect, imageWidth, imageHeight) {
  const safe = clampCrop(crop);
  if (!aspect || !imageWidth || !imageHeight) return safe;

  const normalizedAspect = aspect * (imageHeight / imageWidth);
  const centerX = safe.x + safe.w / 2;
  const centerY = safe.y + safe.h / 2;
  const area = safe.w * safe.h;

  let w = Math.sqrt(area * normalizedAspect);
  let h = Math.sqrt(area / normalizedAspect);

  if (w > 1) {
    w = 1;
    h = w / normalizedAspect;
  }
  if (h > 1) {
    h = 1;
    w = h * normalizedAspect;
  }

  return clampCrop({
    x: clamp(centerX - w / 2, 0, 1 - w),
    y: clamp(centerY - h / 2, 0, 1 - h),
    w,
    h,
  });
}

export function fitDimensions(width, height, maxDimension = null) {
  if (!maxDimension || maxDimension <= 0) {
    return { width, height, scale: 1 };
  }

  const scale = Math.min(1, maxDimension / Math.max(width, height));

  return {
    width: Math.max(1, Math.round(width * scale)),
    height: Math.max(1, Math.round(height * scale)),
    scale,
  };
}

export function getTextFontSize(height, sizePercent) {
  return Math.max(10, Math.round(height * (sizePercent / 100)));
}

const TEXT_POSITIONS = {
  "top-left": ["left", "top"],
  "top-center": ["center", "top"],
  "top-right": ["right", "top"],
  "middle-left": ["left", "middle"],
  center: ["center", "middle"],
  "middle-right": ["right", "middle"],
  "bottom-left": ["left", "bottom"],
  "bottom-center": ["center", "bottom"],
  "bottom-right": ["right", "bottom"],
};

export function anchorPoint(position, width, height, padding = 0) {
  const [horizontal, vertical] =
    TEXT_POSITIONS[position] ?? TEXT_POSITIONS["bottom-center"];

  const x =
    horizontal === "left"
      ? padding
      : horizontal === "right"
        ? width - padding
        : width / 2;
  const y =
    vertical === "top"
      ? padding
      : vertical === "bottom"
        ? height - padding
        : height / 2;

  const textAlign =
    horizontal === "left" ? "left" : horizontal === "right" ? "right" : "center";
  const textBaseline =
    vertical === "top" ? "top" : vertical === "bottom" ? "bottom" : "middle";

  return { x, y, textAlign, textBaseline };
}

function parseHex(hex) {
  const value = String(hex).trim().replace(/^#/, "");
  if (value.length === 3) {
    return value
      .split("")
      .map((character) => parseInt(character + character, 16));
  }
  if (value.length === 6 && /^[0-9a-f]{6}$/i.test(value)) {
    return [0, 2, 4].map((offset) => parseInt(value.slice(offset, offset + 2), 16));
  }
  return [0, 0, 0];
}

function channelToLinear(value) {
  const ratio = value / 255;
  return ratio <= 0.04045 ? ratio / 12.92 : ((ratio + 0.055) / 1.055) ** 2.4;
}

/** Picks dark or light ink so stroked text stays visible on any fill color. */
export function getContrastColor(hex) {
  const [r, g, b] = parseHex(hex).map(channelToLinear);
  const luminance = 0.2126 * r + 0.7152 * g + 0.0722 * b;

  return luminance > 0.4 ? "#101413" : "#ffffff";
}

export function buildOutputName(name, formatId) {
  const format = getOutputFormat(formatId);
  const base =
    String(name ?? "")
      .replace(/\.[^.]+$/, "")
      .trim() || "image";

  return `${base}-optimized.${format.extension}`;
}
