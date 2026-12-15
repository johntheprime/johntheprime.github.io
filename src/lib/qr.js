export const QR_LEVELS = ["L", "M", "Q", "H"];

const CAPACITY_BYTES = {
  L: 2953,
  M: 2331,
  Q: 1663,
  H: 1273,
};

export function getQrByteLength(value) {
  return new TextEncoder().encode(value).length;
}

/**
 * Returns a structured error so the UI can localize it.
 * @returns {{code: "empty"} | {code: "tooLong", params: {bytes: number, level: string, max: number}} | null}
 */
export function validateQrInput(value, level = "M") {
  if (!value.trim()) {
    return { code: "empty" };
  }

  const max = CAPACITY_BYTES[level] ?? CAPACITY_BYTES.M;
  const bytes = getQrByteLength(value);

  if (bytes > max) {
    return { code: "tooLong", params: { bytes, level, max } };
  }

  return null;
}
