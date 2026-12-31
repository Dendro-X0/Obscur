/**
 * Short human friend codes — OBSCUR-XXXXXX (6 chars).
 * Product face for discovery · ≠ OB2/OB3 transport tokens · ≠ relay publish Pass.
 */

const FALLBACK_FRIEND_CODE_PREFIX = "OBSCUR";
const FRIEND_CODE_RANDOM_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";

export const FRIEND_CODE_PREFIX = FALLBACK_FRIEND_CODE_PREFIX;
export const FRIEND_CODE_SUFFIX_LENGTH = 6;

export const normalizeFriendCodeSuffixInput = (value: string): string => {
  const normalized = value.trim().toUpperCase();
  const maybeWithoutPrefix = normalized.startsWith(`${FRIEND_CODE_PREFIX}-`)
    ? normalized.slice(FRIEND_CODE_PREFIX.length + 1)
    : normalized.includes("-")
      ? normalized.slice(normalized.indexOf("-") + 1)
      : normalized;
  return maybeWithoutPrefix.replace(/[^A-Z0-9]/g, "").slice(0, FRIEND_CODE_SUFFIX_LENGTH);
};

export const buildFriendCodeFromSuffix = (suffix: string): string => {
  const normalizedSuffix = normalizeFriendCodeSuffixInput(suffix);
  return normalizedSuffix.length > 0 ? `${FRIEND_CODE_PREFIX}-${normalizedSuffix}` : "";
};

export const extractFriendCodeSuffix = (friendCode: string | undefined | null): string => {
  if (!friendCode) {
    return "";
  }
  const normalized = friendCode.trim().toUpperCase();
  if (normalized.startsWith(`${FRIEND_CODE_PREFIX}-`)) {
    return normalized.slice(FRIEND_CODE_PREFIX.length + 1).slice(0, FRIEND_CODE_SUFFIX_LENGTH);
  }
  return normalizeFriendCodeSuffixInput(normalized);
};

export const isCanonicalFriendCode = (friendCode: string | undefined | null): boolean => {
  if (!friendCode) {
    return false;
  }
  const normalized = friendCode.trim().toUpperCase();
  const suffix = extractFriendCodeSuffix(normalized);
  return normalized === `${FRIEND_CODE_PREFIX}-${suffix}`
    && suffix.length === FRIEND_CODE_SUFFIX_LENGTH;
};

const randomInt = (maxExclusive: number): number => {
  if (
    typeof globalThis !== "undefined"
    && typeof globalThis.crypto !== "undefined"
    && typeof globalThis.crypto.getRandomValues === "function"
  ) {
    const bytes = new Uint32Array(1);
    globalThis.crypto.getRandomValues(bytes);
    return bytes[0]! % maxExclusive;
  }
  return Math.floor(Math.random() * maxExclusive);
};

export const generateRandomFriendCode = (): string => {
  let suffix = "";
  for (let i = 0; i < FRIEND_CODE_SUFFIX_LENGTH; i += 1) {
    suffix += FRIEND_CODE_RANDOM_ALPHABET[randomInt(FRIEND_CODE_RANDOM_ALPHABET.length)];
  }
  return buildFriendCodeFromSuffix(suffix);
};
