/**
 * R67 — device-local unread conversation ids.
 * Profile-scoped localStorage · ≠ Soft L3 invent · ≠ Continuity invent · ≠ push notification Pass.
 */

export const CONVERSATION_UNREAD_STORAGE_PREFIX = "obscur.vite.conversation-unread.v1";

export const getConversationUnreadStorageKey = (profileId: string): string => (
  `${CONVERSATION_UNREAD_STORAGE_PREFIX}::${profileId.trim() || "default"}`
);

const normalizeId = (conversationId: string): string => conversationId.trim().toLowerCase();

const readStore = (profileId: string): string[] => {
  if (typeof window === "undefined" || !window.localStorage) {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(getConversationUnreadStorageKey(profileId));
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
      getConversationUnreadStorageKey(profileId),
      JSON.stringify([...ids]),
    );
  } catch {
    // Best-effort local residue only.
  }
};

export const listUnreadConversations = (profileId: string): ReadonlyArray<string> => (
  readStore(profileId)
);

export const isConversationUnread = (
  profileId: string,
  conversationId: string,
): boolean => {
  const id = normalizeId(conversationId);
  if (!id) {
    return false;
  }
  return readStore(profileId).includes(id);
};

export const setConversationUnread = (
  profileId: string,
  conversationId: string,
  unread: boolean,
): ReadonlyArray<string> => {
  const id = normalizeId(conversationId);
  if (!id) {
    return readStore(profileId);
  }
  const current = readStore(profileId);
  const next = unread
    ? (current.includes(id) ? current : [id, ...current])
    : current.filter((row) => row !== id);
  writeStore(profileId, next);
  return next;
};

/** R82 — clear all local unread conversation ids. */
export const clearAllUnreadConversations = (
  profileId: string,
): ReadonlyArray<string> => {
  writeStore(profileId, []);
  return [];
};
