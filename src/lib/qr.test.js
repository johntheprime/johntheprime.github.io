import { describe, expect, it } from "vitest";
import { getQrByteLength, validateQrInput } from "./qr";

describe("QR validation", () => {
  it("counts UTF-8 bytes rather than characters", () => {
    expect(getQrByteLength("abc")).toBe(3);
    expect(getQrByteLength("你好")).toBe(6);
  });

  it("requires non-empty input", () => {
    expect(validateQrInput("   ")).toMatch(/enter a url/i);
  });

  it("accepts input within the selected capacity", () => {
    expect(validateQrInput("https://example.com", "H")).toBeNull();
  });

  it("rejects input beyond the selected capacity", () => {
    const message = validateQrInput("a".repeat(2000), "H");
    expect(message).toMatch(/too long/i);
    expect(message).toContain("2000 bytes");
  });
});
