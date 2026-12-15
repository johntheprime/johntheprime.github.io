export const CHARACTER_SETS = {
  lowercase: "abcdefghijklmnopqrstuvwxyz",
  uppercase: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
  numbers: "0123456789",
  symbols: "!@#$%^&*()-_=+[]{};:,.?/|~",
};

const AMBIGUOUS = new Set("Il1O0o");

const SET_KEYS = Object.keys(CHARACTER_SETS);

function defaultRandom() {
  if (typeof crypto === "undefined" || !crypto.getRandomValues) {
    const error = new Error("Secure randomness is unavailable in this browser.");
    error.code = "noCrypto";
    throw error;
  }
  return crypto.getRandomValues(new Uint32Array(1))[0];
}

function randomIndex(max, random) {
  if (max <= 0) return 0;
  const limit = Math.floor(0x100000000 / max) * max;
  let value = random();

  while (value >= limit) {
    value = random();
  }

  return value % max;
}

export function getSelectedSets(options) {
  return SET_KEYS.filter((key) => options[key]).map((key) => {
    const characters = CHARACTER_SETS[key];
    return options.excludeAmbiguous
      ? [...characters].filter((character) => !AMBIGUOUS.has(character)).join("")
      : characters;
  });
}

export function getPoolSize(options) {
  return getSelectedSets(options).reduce(
    (total, characters) => total + characters.length,
    0,
  );
}

export function generatePassword(options, random = defaultRandom) {
  const length = Math.min(64, Math.max(8, Math.round(options.length) || 16));
  const sets = getSelectedSets(options);
  const pool = sets.join("");

  if (sets.length === 0) {
    const error = new Error("Select at least one character set.");
    error.code = "noCharacterSet";
    throw error;
  }

  const characters = sets.map(
    (set) => set[randomIndex(set.length, random)],
  );

  while (characters.length < length) {
    characters.push(pool[randomIndex(pool.length, random)]);
  }

  for (let index = characters.length - 1; index > 0; index -= 1) {
    const swapWith = randomIndex(index + 1, random);
    [characters[index], characters[swapWith]] = [
      characters[swapWith],
      characters[index],
    ];
  }

  return characters.join("");
}

export function estimateEntropy(options) {
  const poolSize = getPoolSize(options);
  if (poolSize === 0) return 0;
  const length = Math.min(64, Math.max(8, Math.round(options.length) || 16));
  return Math.round(length * Math.log2(poolSize) * 10) / 10;
}

const STRENGTH_LEVELS = [
  { min: 0, key: "weak", score: 1 },
  { min: 40, key: "fair", score: 2 },
  { min: 60, key: "strong", score: 3 },
  { min: 90, key: "veryStrong", score: 4 },
];

export function getStrength(bits) {
  let level = STRENGTH_LEVELS[0];

  for (const candidate of STRENGTH_LEVELS) {
    if (bits >= candidate.min) level = candidate;
  }

  return {
    ...level,
    percent: Math.min(100, Math.round((bits / 128) * 100)),
  };
}
