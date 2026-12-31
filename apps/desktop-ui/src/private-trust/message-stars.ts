/**
 * R75 — device-local starred message ids.
 * Profile-scoped localStorage · ≠ Soft L3 invent · ≠ Continuity invent · ≠ multiparty sync Pass · ≠ wire star sync.
 */

export const MESSAGE_STARS_STORAGE_PREFIX = "obscur.vite.message-stars.v1";

export const getMessageStarsStorageKey = (profileId: string): string => (
  `${MESSAGE_STARS_STORAGE_PREFIX}::${profileId.trim() || "default"}`
);

const normalizeId = (messageId: string): string => messageId.trim();

const readStore = (profileId: string): string[] => {
  if (typeof window === "undefined" || !window.localStorage) {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(getMessageStarsStorageKey(profileId));
    if (!raw) {
      return [];
    }
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) {
      return [];
    }
    return parsed
      .filter((id): id is string => typeof id === "string" && normalizeId(id).length > 0)
      .map(normalizeId);
  } catch {
    return [];
  }
};

const writeStore = (profileId: string, ids: ReadonlyArray<string>): void => {
  if (typeof window === "undefined" || !window.localStorage) {
    return;
  }
  try {
    window.localStorage.setItem(
      getMessageStarsStorageKey(profileId),
      JSON.stringify([...ids]),
    );
  } catch {
    // Best-effort local residue only.
  }
};

export const listStarredMessages = (profileId: string): ReadonlyArray<string> => (
  readStore(profileId)
);

export const isMessageStarred = (
  profileId: string,
  messageId: string,
): boolean => {
  const id = normalizeId(messageId);
  if (!id) {
    return false;
  }
  return readStore(profileId).includes(id);
};

export const setMessageStarred = (
  profileId: string,
  messageId: string,
  starred: boolean,
): ReadonlyArray<string> => {
  const id = normalizeId(messageId);
  if (!id) {
    return readStore(profileId);
  }
  const current = readStore(profileId);
  const next = starred
    ? (current.includes(id) ? current : [id, ...current])
    : current.filter((row) => row !== id);
  writeStore(profileId, next);
  return next;
};

/** R88 — clear all local starred message ids. */
export const clearAllStarredMessages = (
  profileId: string,
): ReadonlyArray<string> => {
  writeStore(profileId, []);
  return [];
};
