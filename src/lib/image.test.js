import { describe, expect, it } from "vitest";
import {
  MAX_FILE_BYTES,
  anchorPoint,
  applyAspect,
  buildOutputName,
  clampCrop,
  fitDimensions,
  getContrastColor,
  getOutputFormat,
  getTextFontSize,
  moveCrop,
  resizeCropFromHandle,
  resolveCrop,
  validateImageFile,
} from "./image";

describe("image file validation", () => {
  it("accepts supported image types under the size limit", () => {
    expect(validateImageFile({ type: "image/png", size: 1024 })).toBeNull();
    expect(validateImageFile({ type: "image/webp", size: 1024 })).toBeNull();
  });

  it("rejects other file types", () => {
    expect(validateImageFile({ type: "application/pdf", size: 10 })).toEqual({
      code: "unsupported",
    });
    expect(validateImageFile({ type: "", size: 10 })).toEqual({
      code: "unsupported",
    });
  });

  it("rejects files over the limit", () => {
    expect(
      validateImageFile({ type: "image/png", size: MAX_FILE_BYTES + 1 }),
    ).toEqual({ code: "tooLarge", params: { limit: 30 } });
  });
});

describe("output formats", () => {
  it("falls back to WebP", () => {
    expect(getOutputFormat("jpeg").extension).toBe("jpg");
    expect(getOutputFormat("unknown").id).toBe("webp");
    expect(getOutputFormat("png").quality).toBe(false);
  });

  it("builds a download name from the original filename", () => {
    expect(buildOutputName("holiday.photo.png", "webp")).toBe(
      "holiday.photo-optimized.webp",
    );
    expect(buildOutputName("scan", "jpeg")).toBe("scan-optimized.jpg");
    expect(buildOutputName("", "png")).toBe("image-optimized.png");
  });
});

describe("crop geometry", () => {
  it("keeps crops inside the image", () => {
    expect(clampCrop({ x: -0.2, y: 0.8, w: 0.5, h: 0.5 })).toEqual({
      x: 0,
      y: 0.5,
      w: 0.5,
      h: 0.5,
    });
    expect(clampCrop({ x: 0, y: 0, w: 0, h: 0 })).toEqual({
      x: 0,
      y: 0,
      w: 0.05,
      h: 0.05,
    });
  });

  it("resolves normalized crops to source pixels", () => {
    expect(
      resolveCrop({ x: 0.25, y: 0.5, w: 0.5, h: 0.5 }, 2000, 1000),
    ).toEqual({
      x: 500,
      y: 500,
      width: 1000,
      height: 500,
    });
  });

  it("moves a crop without leaving the image", () => {
    const moved = moveCrop({ x: 0.2, y: 0.2, w: 0.5, h: 0.5 }, 0.1, -0.5);
    expect(moved.x).toBeCloseTo(0.3, 10);
    expect(moved.y).toBe(0);
    expect(moved.w).toBeCloseTo(0.5, 10);
    expect(moved.h).toBeCloseTo(0.5, 10);

    expect(moveCrop({ x: 0.4, y: 0.4, w: 0.5, h: 0.5 }, 0.5, 0.5)).toEqual({
      x: 0.5,
      y: 0.5,
      w: 0.5,
      h: 0.5,
    });
  });

  it("resizes from a corner handle with the opposite corner anchored", () => {
    const start = { x: 0.2, y: 0.2, w: 0.4, h: 0.4 };

    const southeast = resizeCropFromHandle(
      start,
      "se",
      { x: 0.8, y: 0.9 },
      { imageWidth: 1000, imageHeight: 1000 },
    );
    expect(southeast.x).toBeCloseTo(0.2, 10);
    expect(southeast.y).toBeCloseTo(0.2, 10);
    expect(southeast.w).toBeCloseTo(0.6, 10);
    expect(southeast.h).toBeCloseTo(0.7, 10);

    const northwest = resizeCropFromHandle(
      start,
      "nw",
      { x: 0.1, y: 0.05 },
      { imageWidth: 1000, imageHeight: 1000 },
    );
    expect(northwest.x).toBeCloseTo(0.1, 10);
    expect(northwest.y).toBeCloseTo(0.05, 10);
    expect(northwest.w).toBeCloseTo(0.5, 10);
    expect(northwest.h).toBeCloseTo(0.55, 10);
  });

  it("keeps the source-pixel aspect ratio while resizing", () => {
    const result = resizeCropFromHandle(
      { x: 0, y: 0, w: 0.5, h: 0.5 },
      "se",
      { x: 0.3, y: 0.2 },
      { aspect: 1, imageWidth: 2000, imageHeight: 1000 },
    );

    // A square in a 2:1 image has half as much normalized width as height.
    expect(result.x).toBeCloseTo(0, 10);
    expect(result.y).toBeCloseTo(0, 10);
    expect(result.w).toBeCloseTo(0.3, 10);
    expect(result.h).toBeCloseTo(0.6, 10);

    const clamped = resizeCropFromHandle(
      { x: 0, y: 0, w: 0.5, h: 0.5 },
      "se",
      { x: 0.9, y: 0.9 },
      { aspect: 1, imageWidth: 2000, imageHeight: 1000 },
    );
    expect(clamped.w).toBeCloseTo(0.5, 10);
    expect(clamped.h).toBeCloseTo(1, 10);
  });

  it("fits an existing crop to a new aspect ratio around its center", () => {
    const square = applyAspect({ x: 0, y: 0, w: 1, h: 1 }, 1, 2000, 1000);
    expect(square.x).toBeCloseTo(0.25, 10);
    expect(square.y).toBeCloseTo(0, 10);
    expect(square.w).toBeCloseTo(0.5, 10);
    expect(square.h).toBeCloseTo(1, 10);

    const wide = applyAspect({ x: 0, y: 0, w: 1, h: 1 }, 16 / 9, 2000, 1000);
    expect(wide.x).toBeCloseTo(0.05555, 4);
    expect(wide.y).toBeCloseTo(0, 10);
    expect(wide.w).toBeCloseTo(8 / 9, 10);
    expect(wide.h).toBeCloseTo(1, 10);
  });
});

describe("resize and text helpers", () => {
  it("fits the longest side without upscaling", () => {
    expect(fitDimensions(4000, 3000, 2000)).toEqual({
      width: 2000,
      height: 1500,
      scale: 0.5,
    });
    expect(fitDimensions(800, 600, 2000)).toEqual({
      width: 800,
      height: 600,
      scale: 1,
    });
    expect(fitDimensions(800, 600, null)).toEqual({
      width: 800,
      height: 600,
      scale: 1,
    });
  });

  it("scales text size relative to the output height", () => {
    expect(getTextFontSize(1000, 6)).toBe(60);
    expect(getTextFontSize(100, 1)).toBe(10);
  });

  it("anchors text with the right alignment and baseline", () => {
    expect(anchorPoint("top-left", 1000, 500, 20)).toEqual({
      x: 20,
      y: 20,
      textAlign: "left",
      textBaseline: "top",
    });
    expect(anchorPoint("center", 1000, 500, 20)).toEqual({
      x: 500,
      y: 250,
      textAlign: "center",
      textBaseline: "middle",
    });
    expect(anchorPoint("bottom-right", 1000, 500, 20)).toEqual({
      x: 980,
      y: 480,
      textAlign: "right",
      textBaseline: "bottom",
    });
  });

  it("picks a readable outline color for the text fill", () => {
    expect(getContrastColor("#ffffff")).toBe("#101413");
    expect(getContrastColor("#000000")).toBe("#ffffff");
    expect(getContrastColor("#f5c400")).toBe("#101413");
    expect(getContrastColor("#123")).toBe("#ffffff");
  });
});
