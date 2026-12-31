/**
 * R62 — device-local muted conversation ids.
 * Profile-scoped localStorage · ≠ Soft L3 invent · ≠ Continuity invent · ≠ push notification Pass.
 */

export const CONVERSATION_MUTES_STORAGE_PREFIX = "obscur.vite.conversation-mutes.v1";

export const getConversationMutesStorageKey = (profileId: string): string => (
  `${CONVERSATION_MUTES_STORAGE_PREFIX}::${profileId.trim() || "default"}`
);

const normalizeId = (conversationId: string): string => conversationId.trim().toLowerCase();

const readStore = (profileId: string): string[] => {
  if (typeof window === "undefined" || !window.localStorage) {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(getConversationMutesStorageKey(profileId));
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
      getConversationMutesStorageKey(profileId),
      JSON.stringify([...ids]),
    );
  } catch {
    // Best-effort local residue only.
  }
};

export const listMutedConversations = (profileId: string): ReadonlyArray<string> => (
  readStore(profileId)
);

export const isConversationMuted = (
  profileId: string,
  conversationId: string,
): boolean => {
  const id = normalizeId(conversationId);
  if (!id) {
    return false;
  }
  return readStore(profileId).includes(id);
};

export const setConversationMuted = (
  profileId: string,
  conversationId: string,
  muted: boolean,
): ReadonlyArray<string> => {
  const id = normalizeId(conversationId);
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

/** R96 — clear all local muted conversation ids. */
export const clearAllMutedConversations = (
  profileId: string,
): ReadonlyArray<string> => {
  writeStore(profileId, []);
  return [];
};
