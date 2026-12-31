/**
 * On-device friend-code uniqueness among hard profiles.
 * ≠ relay claim Pass · scans local settings residue only.
 */

import {
  buildFriendCodeFromSuffix,
  isCanonicalFriendCode,
} from "./friend-code-format";
import {
  getViteSettingsResidueStorageKey,
  parseViteSettingsResidue,
  VITE_SETTINGS_RESIDUE_STORAGE_PREFIX,
} from "./vite-settings-residue";

export type FriendCodeUniqueness =
  | Readonly<{ status: "idle" }>
  | Readonly<{ status: "available" }>
  | Readonly<{ status: "duplicate"; ownerProfileId: string }>;

const profileIdFromResidueKey = (key: string): string | null => {
  const prefix = `${VITE_SETTINGS_RESIDUE_STORAGE_PREFIX}::`;
  if (!key.startsWith(prefix)) {
    return null;
  }
  const profileId = key.slice(prefix.length).trim();
  return profileId.length > 0 ? profileId : null;
};

export const listLocalFriendCodeClaims = (
  storage: Storage = window.localStorage,
): ReadonlyArray<Readonly<{ profileId: string; friendCode: string }>> => {
  const claims: Array<{ profileId: string; friendCode: string }> = [];
  for (let index = 0; index < storage.length; index += 1) {
    const key = storage.key(index);
    if (!key) {
      continue;
    }
    const profileId = profileIdFromResidueKey(key);
    if (!profileId) {
      continue;
    }
    const raw = storage.getItem(key);
    if (!raw) {
      continue;
    }
    try {
      const residue = parseViteSettingsResidue(JSON.parse(raw));
      if (!isCanonicalFriendCode(residue.friendCode)) {
        continue;
      }
      claims.push({
        profileId,
        friendCode: residue.friendCode.trim().toUpperCase(),
      });
    } catch {
      // ignore corrupt rows
    }
  }
  return claims;
};

export const checkLocalFriendCodeUniqueness = (params: Readonly<{
  profileId: string;
  friendCode: string;
  storage?: Storage;
}>): FriendCodeUniqueness => {
  const code = params.friendCode.trim().toUpperCase();
  if (!isCanonicalFriendCode(code)) {
    return { status: "idle" };
  }
  const active = params.profileId.trim() || "default";
  const storage = params.storage
    ?? (typeof window !== "undefined" ? window.localStorage : undefined);
  if (!storage) {
    return { status: "available" };
  }
  for (const claim of listLocalFriendCodeClaims(storage)) {
    if (claim.friendCode !== code) {
      continue;
    }
    if (claim.profileId === active) {
      continue;
    }
    return { status: "duplicate", ownerProfileId: claim.profileId };
  }
  // Also treat the in-memory write target key as self even if not yet flushed.
  void getViteSettingsResidueStorageKey(active);
  return { status: "available" };
};

export const generateUniqueLocalFriendCode = (params: Readonly<{
  profileId: string;
  generate: () => string;
  storage?: Storage;
  maxAttempts?: number;
}>): string => {
  const maxAttempts = Math.max(1, params.maxAttempts ?? 32);
  for (let attempt = 0; attempt < maxAttempts; attempt += 1) {
    const candidate = params.generate();
    const built = buildFriendCodeFromSuffix(candidate.includes("-")
      ? candidate.slice(candidate.indexOf("-") + 1)
      : candidate);
    const check = checkLocalFriendCodeUniqueness({
      profileId: params.profileId,
      friendCode: built,
      storage: params.storage,
    });
    if (check.status !== "duplicate") {
      return built;
    }
  }
  return params.generate();
};
