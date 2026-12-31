/**
 * R60 — device-local pinned joined-room ids.
 * Profile-scoped localStorage · ≠ Soft L3 invent · ≠ Continuity invent · ≠ multiparty sync Pass.
 */

export const GROUP_PINS_STORAGE_PREFIX = "obscur.vite.group-pins.v1";

export const getGroupPinsStorageKey = (profileId: string): string => (
  `${GROUP_PINS_STORAGE_PREFIX}::${profileId.trim() || "default"}`
);

const normalizeId = (groupId: string): string => groupId.trim();

const readStore = (profileId: string): string[] => {
  if (typeof window === "undefined" || !window.localStorage) {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(getGroupPinsStorageKey(profileId));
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
      getGroupPinsStorageKey(profileId),
      JSON.stringify([...ids]),
    );
  } catch {
    // Best-effort local residue only.
  }
};

export const listPinnedGroups = (profileId: string): ReadonlyArray<string> => (
  readStore(profileId)
);

export const isGroupPinned = (
  profileId: string,
  groupId: string,
): boolean => {
  const id = normalizeId(groupId);
  if (!id) {
    return false;
  }
  return readStore(profileId).includes(id);
};

export const setGroupPinned = (
  profileId: string,
  groupId: string,
  pinned: boolean,
): ReadonlyArray<string> => {
  const id = normalizeId(groupId);
  if (!id) {
    return readStore(profileId);
  }
  const current = readStore(profileId);
  const next = pinned
    ? (current.includes(id) ? current : [id, ...current])
    : current.filter((row) => row !== id);
  writeStore(profileId, next);
  return next;
};

/** R97 — clear all local pinned room ids. */
export const clearAllPinnedGroups = (
  profileId: string,
): ReadonlyArray<string> => {
  writeStore(profileId, []);
  return [];
};
