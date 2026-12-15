export const QR_LEVELS = [
  { value: "L", label: "Low (7%)" },
  { value: "M", label: "Medium (15%)" },
  { value: "Q", label: "Quartile (25%)" },
  { value: "H", label: "High (30%)" },
];

const CAPACITY_BYTES = {
  L: 2953,
  M: 2331,
  Q: 1663,
  H: 1273,
};

export function getQrByteLength(value) {
  return new TextEncoder().encode(value).length;
}

export function validateQrInput(value, level = "M") {
  if (!value.trim()) {
    return "Enter a URL or some text to encode.";
  }

  const max = CAPACITY_BYTES[level] ?? CAPACITY_BYTES.M;
  const bytes = getQrByteLength(value);

  if (bytes > max) {
    return `This text is ${bytes} bytes, which is too long for ${level} error correction (${max} bytes max). Shorten the text or choose a lower level.`;
  }

  return null;
}
