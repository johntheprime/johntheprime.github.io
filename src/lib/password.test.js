import { describe, expect, it } from "vitest";
import {
  estimateEntropy,
  generatePassword,
  getStrength,
  getPoolSize,
} from "./password";

const allSets = {
  length: 20,
  lowercase: true,
  uppercase: true,
  numbers: true,
  symbols: true,
  excludeAmbiguous: false,
};

describe("generatePassword", () => {
  it("honors the requested length", () => {
    for (const length of [8, 16, 32, 64]) {
      expect(generatePassword({ ...allSets, length })).toHaveLength(length);
    }
  });

  it("includes at least one character from each selected set", () => {
    for (let run = 0; run < 200; run += 1) {
      const password = generatePassword({ ...allSets, length: 8 });
      expect(password).toMatch(/[a-z]/);
      expect(password).toMatch(/[A-Z]/);
      expect(password).toMatch(/[0-9]/);
      expect(password).toMatch(/[^a-zA-Z0-9]/);
    }
  });

  it("omits ambiguous characters when asked", () => {
    for (let run = 0; run < 100; run += 1) {
      const password = generatePassword({
        ...allSets,
        excludeAmbiguous: true,
      });
      expect(password).not.toMatch(/[Il1O0o]/);
    }
  });

  it("uses only the selected set", () => {
    const password = generatePassword({
      length: 24,
      lowercase: true,
      uppercase: false,
      numbers: false,
      symbols: false,
      excludeAmbiguous: false,
    });
    expect(password).toMatch(/^[a-z]{24}$/);
  });

  it("throws when no character set is selected", () => {
    expect(() =>
      generatePassword({
        length: 20,
        lowercase: false,
        uppercase: false,
        numbers: false,
        symbols: false,
        excludeAmbiguous: false,
      }),
    ).toThrow(/at least one character set/i);
  });

  it("clamps the length to a usable range", () => {
    expect(generatePassword({ ...allSets, length: 2 })).toHaveLength(8);
    expect(generatePassword({ ...allSets, length: 500 })).toHaveLength(64);
  });
});

describe("entropy and strength", () => {
  it("computes entropy from the pool size and length", () => {
    const options = {
      length: 20,
      lowercase: true,
      uppercase: false,
      numbers: false,
      symbols: false,
      excludeAmbiguous: false,
    };
    expect(estimateEntropy(options)).toBeCloseTo(94, 0);
    expect(getPoolSize(options)).toBe(26);
  });

  it("labels stronger passwords with a higher score", () => {
    expect(getStrength(20).label).toBe("Weak");
    expect(getStrength(50).label).toBe("Fair");
    expect(getStrength(70).label).toBe("Strong");
    expect(getStrength(120).label).toBe("Very strong");
    expect(getStrength(120).percent).toBe(94);
  });
});
