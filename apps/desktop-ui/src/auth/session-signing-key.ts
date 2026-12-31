/**
 * Remaster session signing key.
 * Populated on passphrase unlock · cleared on Lock.
 * Memory + sessionStorage (tab lifetime) so Vite refresh / HMR / shell-lease
 * resume do not force passphrase re-entry for Obscur-Nostr send.
 * ≠ disk Continuity Pass · Soft L3 invent false · never stores passphrase.
 */

import type { PrivateKeyHex } from "@dweb/crypto/private-key-hex";

export const SESSION_SIGNING_KEY_STORAGE_PREFIX = "obscur.auth.session-signing-key.v1";

const keysByProfile = new Map<string, PrivateKeyHex>();

const normalizeProfile = (profileId: string): string => profileId.trim() || "default";

const isPrivateKeyHex = (value: string): value is PrivateKeyHex => (
  /^[0-9a-f]{64}$/.test(value)
);

export const getSessionSigningKeyStorageKey = (profileId: string): string => (
  `${SESSION_SIGNING_KEY_STORAGE_PREFIX}::${normalizeProfile(profileId)}`
);

const persistSessionMirror = (profileId: string, privateKeyHex: PrivateKeyHex): void => {
  if (typeof sessionStorage === "undefined") {
    return;
  }
  try {
    sessionStorage.setItem(getSessionSigningKeyStorageKey(profileId), privateKeyHex);
  } catch {
    // private mode / quota · memory Map still holds the key
  }
};

const clearSessionMirror = (profileId: string): void => {
  if (typeof sessionStorage === "undefined") {
    return;
  }
  try {
    sessionStorage.removeItem(getSessionSigningKeyStorageKey(profileId));
  } catch {
    // best-effort
  }
};

const hydrateFromSessionMirror = (profileId: string): PrivateKeyHex | null => {
  if (typeof sessionStorage === "undefined") {
    return null;
  }
  try {
    const raw = (sessionStorage.getItem(getSessionSigningKeyStorageKey(profileId)) ?? "")
      .trim()
      .toLowerCase();
    if (!isPrivateKeyHex(raw)) {
      return null;
    }
    keysByProfile.set(normalizeProfile(profileId), raw);
    return raw;
  } catch {
    return null;
  }
};

export const setSessionSigningKey = (
  profileId: string,
  privateKeyHex: PrivateKeyHex,
): void => {
  const id = normalizeProfile(profileId);
  const key = privateKeyHex.trim().toLowerCase() as PrivateKeyHex;
  if (!id || !isPrivateKeyHex(key)) {
    return;
  }
  keysByProfile.set(id, key);
  persistSessionMirror(id, key);
};

export const readSessionSigningKey = (profileId: string): PrivateKeyHex | null => {
  const id = normalizeProfile(profileId);
  const mem = keysByProfile.get(id);
  if (mem) {
    return mem;
  }
  return hydrateFromSessionMirror(id);
};

export const clearSessionSigningKey = (profileId: string): void => {
  const id = normalizeProfile(profileId);
  keysByProfile.delete(id);
  clearSessionMirror(id);
};

/** Test helper — drop memory Map only (simulate HMR remount · sessionStorage intact). */
export const clearSessionSigningKeyMemoryForTests = (): void => {
  keysByProfile.clear();
};

export const clearAllSessionSigningKeysForTests = (): void => {
  keysByProfile.clear();
  if (typeof sessionStorage === "undefined") {
    return;
  }
  try {
    const prefix = `${SESSION_SIGNING_KEY_STORAGE_PREFIX}::`;
    const doomed: string[] = [];
    for (let i = 0; i < sessionStorage.length; i += 1) {
      const key = sessionStorage.key(i);
      if (key?.startsWith(prefix)) {
        doomed.push(key);
      }
    }
    for (const key of doomed) {
      sessionStorage.removeItem(key);
    }
  } catch {
    // ignore
  }
};
