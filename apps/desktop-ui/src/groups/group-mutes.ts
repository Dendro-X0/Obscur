/**
 * R63 — device-local muted joined-room ids.
 * Profile-scoped localStorage · ≠ Soft L3 invent · ≠ Continuity invent · ≠ multiparty sync Pass · ≠ push invent.
 */

export const GROUP_MUTES_STORAGE_PREFIX = "obscur.vite.group-mutes.v1";

export const getGroupMutesStorageKey = (profileId: string): string => (
  `${GROUP_MUTES_STORAGE_PREFIX}::${profileId.trim() || "default"}`
);

const normalizeId = (groupId: string): string => groupId.trim();

const readStore = (profileId: string): string[] => {
  if (typeof window === "undefined" || !window.localStorage) {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(getGroupMutesStorageKey(profileId));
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
      getGroupMutesStorageKey(profileId),
      JSON.stringify([...ids]),
    );
  } catch {
    // Best-effort local residue only.
  }
};

export const listMutedGroups = (profileId: string): ReadonlyArray<string> => (
  readStore(profileId)
);

export const isGroupMuted = (
  profileId: string,
  groupId: string,
): boolean => {
  const id = normalizeId(groupId);
  if (!id) {
    return false;
  }
  return readStore(profileId).includes(id);
};

export const setGroupMuted = (
  profileId: string,
  groupId: string,
  muted: boolean,
): ReadonlyArray<string> => {
  const id = normalizeId(groupId);
  if (!id) {
    return readStore(profileId);
  }
  const current = readStore(profileId);
  const next = muted
    ? (current.includes(id) ? current : [id, ...current])
    : current.filter((row) => row !== id);
  writeStore(profileId, next);
  return next;
};

/** R96 — clear all local muted room ids. */
export const clearAllMutedGroups = (
  profileId: string,
): ReadonlyArray<string> => {
  writeStore(profileId, []);
  return [];
};
