/**
 * R58 — device-local pinned conversation ids.
 * Profile-scoped localStorage · ≠ Soft L3 invent · ≠ Continuity Pass · ≠ cross-device sync.
 */

export const CONVERSATION_PINS_STORAGE_PREFIX = "obscur.vite.conversation-pins.v1";

export const getConversationPinsStorageKey = (profileId: string): string => (
  `${CONVERSATION_PINS_STORAGE_PREFIX}::${profileId.trim() || "default"}`
);

const normalizeId = (conversationId: string): string => conversationId.trim().toLowerCase();

const readStore = (profileId: string): string[] => {
  if (typeof window === "undefined" || !window.localStorage) {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(getConversationPinsStorageKey(profileId));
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
      getConversationPinsStorageKey(profileId),
      JSON.stringify([...ids]),
    );
  } catch {
    // Best-effort local residue only.
  }
};

export const listPinnedConversations = (profileId: string): ReadonlyArray<string> => (
  readStore(profileId)
);

export const isConversationPinned = (
  profileId: string,
  conversationId: string,
): boolean => {
  const id = normalizeId(conversationId);
  if (!id) {
    return false;
  }
  return readStore(profileId).includes(id);
};

export const setConversationPinned = (
  profileId: string,
  conversationId: string,
  pinned: boolean,
): ReadonlyArray<string> => {
  const id = normalizeId(conversationId);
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

/** R97 — clear all local pinned conversation ids. */
export const clearAllPinnedConversations = (
  profileId: string,
): ReadonlyArray<string> => {
  writeStore(profileId, []);
  return [];
};
