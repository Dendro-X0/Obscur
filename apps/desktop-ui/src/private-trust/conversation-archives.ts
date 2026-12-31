/**
 * R64 — device-local archived conversation ids (hide from main list).
 * Profile-scoped localStorage · ≠ Soft L3 invent · ≠ Continuity invent · ≠ peer remote archive.
 */

export const CONVERSATION_ARCHIVES_STORAGE_PREFIX = "obscur.vite.conversation-archives.v1";

export const getConversationArchivesStorageKey = (profileId: string): string => (
  `${CONVERSATION_ARCHIVES_STORAGE_PREFIX}::${profileId.trim() || "default"}`
);

const normalizeId = (conversationId: string): string => conversationId.trim().toLowerCase();

const readStore = (profileId: string): string[] => {
  if (typeof window === "undefined" || !window.localStorage) {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(getConversationArchivesStorageKey(profileId));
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
      getConversationArchivesStorageKey(profileId),
      JSON.stringify([...ids]),
    );
  } catch {
    // Best-effort local residue only.
  }
};

export const listArchivedConversations = (profileId: string): ReadonlyArray<string> => (
  readStore(profileId)
);

export const isConversationArchived = (
  profileId: string,
  conversationId: string,
): boolean => {
  const id = normalizeId(conversationId);
  if (!id) {
    return false;
  }
  return readStore(profileId).includes(id);
};

export const setConversationArchived = (
  profileId: string,
  conversationId: string,
  archived: boolean,
): ReadonlyArray<string> => {
  const id = normalizeId(conversationId);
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

/** R101 — clear all local archived conversation ids. */
export const clearAllArchivedConversations = (
  profileId: string,
): ReadonlyArray<string> => {
  writeStore(profileId, []);
  return [];
};
