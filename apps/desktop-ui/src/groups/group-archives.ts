/**
 * R69 — device-local archived joined-room ids (hide from main list).
 * Profile-scoped localStorage · ≠ Soft L3 invent · ≠ Continuity invent · ≠ multiparty sync Pass · ≠ peer remote archive.
 */

export const GROUP_ARCHIVES_STORAGE_PREFIX = "obscur.vite.group-archives.v1";

export const getGroupArchivesStorageKey = (profileId: string): string => (
  `${GROUP_ARCHIVES_STORAGE_PREFIX}::${profileId.trim() || "default"}`
);

const normalizeId = (groupId: string): string => groupId.trim();

const readStore = (profileId: string): string[] => {
  if (typeof window === "undefined" || !window.localStorage) {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(getGroupArchivesStorageKey(profileId));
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
      getGroupArchivesStorageKey(profileId),
      JSON.stringify([...ids]),
    );
  } catch {
    // Best-effort local residue only.
  }
};

export const listArchivedGroups = (profileId: string): ReadonlyArray<string> => (
  readStore(profileId)
);

export const isGroupArchived = (
  profileId: string,
  groupId: string,
): boolean => {
  const id = normalizeId(groupId);
  if (!id) {
    return false;
  }
  return readStore(profileId).includes(id);
};

export const setGroupArchived = (
  profileId: string,
  groupId: string,
  archived: boolean,
): ReadonlyArray<string> => {
  const id = normalizeId(groupId);
  if (!id) {
    return readStore(profileId);
  }
  const current = readStore(profileId);
  const next = archived
    ? (current.includes(id) ? current : [id, ...current])
    : current.filter((row) => row !== id);
  writeStore(profileId, next);
  return next;
};

/** R101 — clear all local archived room ids. */
export const clearAllArchivedGroups = (
  profileId: string,
): ReadonlyArray<string> => {
  writeStore(profileId, []);
  return [];
};
