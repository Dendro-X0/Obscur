/**
 * U23 — device-local message reaction residue.
 * Profile-scoped localStorage · ≠ Soft L3 invent · ≠ reaction sync Pass · ≠ Tor Verified.
 */

import {
  isMessageReactionEmoji,
  type MessageReactionEmoji,
} from "./chrome/message-reaction-emoji";

export const MESSAGE_REACTIONS_STORAGE_PREFIX = "obscur.vite.message-reactions.v1";

export type MessageReactionMap = Readonly<Partial<Record<MessageReactionEmoji, number>>>;
export type MessageReactionsStore = Readonly<Record<string, MessageReactionMap>>;

export const getMessageReactionsStorageKey = (profileId: string): string => (
  `${MESSAGE_REACTIONS_STORAGE_PREFIX}::${profileId.trim() || "default"}`
);

const normalizeId = (messageId: string): string => messageId.trim();

const readStore = (profileId: string): Record<string, MessageReactionMap> => {
  if (typeof window === "undefined" || !window.localStorage) {
    return {};
  }
  try {
    const raw = window.localStorage.getItem(getMessageReactionsStorageKey(profileId));
    if (!raw) {
      return {};
    }
    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }
    const next: Record<string, MessageReactionMap> = {};
    for (const [messageId, reactions] of Object.entries(parsed as Record<string, unknown>)) {
      const id = normalizeId(messageId);
      if (!id || !reactions || typeof reactions !== "object" || Array.isArray(reactions)) {
        continue;
      }
      const map: Partial<Record<MessageReactionEmoji, number>> = {};
      for (const [emoji, count] of Object.entries(reactions as Record<string, unknown>)) {
        if (!isMessageReactionEmoji(emoji)) {
          continue;
        }
        if (typeof count !== "number" || !Number.isFinite(count) || count <= 0) {
          continue;
        }
        map[emoji] = Math.floor(count);
      }
      if (Object.keys(map).length > 0) {
        next[id] = map;
      }
    }
    return next;
  } catch {
    return {};
  }
};

const writeStore = (profileId: string, store: MessageReactionsStore): void => {
  if (typeof window === "undefined" || !window.localStorage) {
    return;
  }
  try {
    window.localStorage.setItem(
      getMessageReactionsStorageKey(profileId),
      JSON.stringify(store),
    );
  } catch {
    // Best-effort local residue only.
  }
};

export const listMessageReactionsStore = (
  profileId: string,
): MessageReactionsStore => readStore(profileId);

export const getMessageReactions = (
  profileId: string,
  messageId: string,
): MessageReactionMap => {
  const id = normalizeId(messageId);
  if (!id) {
    return {};
  }
  return readStore(profileId)[id] ?? {};
};

/** Replace one message’s reaction map (peer hydrate / L0 carrier ingest). */
export const writeMessageReactionsMap = (
  profileId: string,
  messageId: string,
  reactions: MessageReactionMap,
): MessageReactionsStore => {
  const id = normalizeId(messageId);
  if (!id) {
    return readStore(profileId);
  }
  const store = { ...readStore(profileId) };
  const cleaned: Partial<Record<MessageReactionEmoji, number>> = {};
  for (const [emoji, count] of Object.entries(reactions)) {
    if (!isMessageReactionEmoji(emoji)) {
      continue;
    }
    if (typeof count !== "number" || !Number.isFinite(count) || count <= 0) {
      continue;
    }
    cleaned[emoji] = Math.floor(count);
  }
  if (Object.keys(cleaned).length === 0) {
    delete store[id];
  } else {
    store[id] = cleaned;
  }
  writeStore(profileId, store);
  return store;
};

export const toggleMessageReaction = (
  profileId: string,
  messageId: string,
  emoji: MessageReactionEmoji,
): MessageReactionsStore => {
  const id = normalizeId(messageId);
  if (!id) {
    return readStore(profileId);
  }
  const store = { ...readStore(profileId) };
  const current = { ...(store[id] ?? {}) };
  const existing = current[emoji] ?? 0;
  if (existing > 0) {
    delete current[emoji];
  } else {
    current[emoji] = 1;
  }
  if (Object.keys(current).length === 0) {
    delete store[id];
  } else {
    store[id] = current;
  }
  writeStore(profileId, store);
  return store;
};
