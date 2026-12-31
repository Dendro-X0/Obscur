/**
 * RSP1b/c — lab peer-bus reaction wire.
 * Message-scoped shared bus (both peers hydrate the same chips) ·
 * ≠ Nostr kind-7 carrier Pass · ≠ Soft L3 invent · Pass stamp unpaid until named ask.
 */

import type { MessageReactionEmoji } from "../private-trust/chrome/message-reaction-emoji";
import type { MessageReactionMap } from "../private-trust/message-reactions";
import type { ReactionSyncPorts } from "./ports";

/** messageId → emoji → peerIds that reacted */
const bus = new Map<string, Map<MessageReactionEmoji, Set<string>>>();

const messageKey = (messageId: string): string => messageId.trim();

const snapshot = (messageId: string): MessageReactionMap => {
  const entry = bus.get(messageKey(messageId));
  if (!entry) {
    return {};
  }
  const map: Partial<Record<MessageReactionEmoji, number>> = {};
  for (const [emoji, peers] of entry) {
    if (peers.size > 0) {
      map[emoji] = peers.size;
    }
  }
  return map;
};

export const createLabReactionSyncPorts = (): ReactionSyncPorts => ({
  publishReaction: async ({ profileId, messageId, emoji, active }) => {
    const id = messageKey(messageId);
    const peer = profileId.trim() || "default";
    if (!id) {
      throw new Error("messageId required");
    }
    const entry = bus.get(id) ?? new Map<MessageReactionEmoji, Set<string>>();
    const peers = entry.get(emoji) ?? new Set<string>();
    if (active) {
      peers.add(peer);
    } else {
      peers.delete(peer);
    }
    if (peers.size === 0) {
      entry.delete(emoji);
    } else {
      entry.set(emoji, peers);
    }
    if (entry.size === 0) {
      bus.delete(id);
    } else {
      bus.set(id, entry);
    }
  },
  hydrateReactions: async (_profileId, messageId) => {
    const id = messageKey(messageId);
    if (!id) {
      return {};
    }
    return snapshot(id);
  },
  applyHydratedReactions: async (_profileId, messageId, reactions) => {
    const id = messageKey(messageId);
    if (!id) {
      return {};
    }
    // Apply is view-merge only on lab bus — return the shared snapshot after noop write of counts.
    // Peer attribution stays via publishReaction; apply Hydrate returns current shared chips.
    void reactions;
    return snapshot(id);
  },
});

/** Test helper — clear lab bus between cases. */
export const resetLabReactionSyncBus = (): void => {
  bus.clear();
};
