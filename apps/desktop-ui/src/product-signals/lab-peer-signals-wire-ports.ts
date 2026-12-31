/**
 * TPS1b — lab peer-bus typing / presence / delivery wire.
 * Shared process bus · ≠ carrier sync Pass · ≠ Soft L3 invent · dual-peer proof owed.
 */

export type PeerSignalsWirePorts = Readonly<{
  publishTyping: (params: Readonly<{
    conversationId: string;
    isTyping: boolean;
    fromPeerId: string;
    /** Inbound apply · do not re-publish on DM carrier. */
    skipCarrier?: boolean;
  }>) => Promise<void>;
  hydratePeerTyping: (params: Readonly<{
    conversationId: string;
    excludePeerId?: string;
  }>) => Promise<boolean>;
  publishPresence: (params: Readonly<{
    peerOrConversationId: string;
    lastSeenAtMs: number;
    fromPeerId: string;
    /** Inbound apply · do not re-publish on DM carrier. */
    skipCarrier?: boolean;
  }>) => Promise<void>;
  hydratePeerPresence: (params: Readonly<{
    peerOrConversationId: string;
    excludePeerId?: string;
  }>) => Promise<number | null>;
  publishDeliveryReceipt: (params: Readonly<{
    messageEventId: string;
    fromPeerId: string;
    /** Conversation peer for carrier route · omit on inbound apply. */
    conversationId?: string;
    /** Inbound apply · do not re-publish on DM carrier. */
    skipCarrier?: boolean;
  }>) => Promise<void>;
  hydratePeerDelivery: (params: Readonly<{
    messageEventId: string;
  }>) => Promise<boolean>;
}>;

const typingBus = new Map<string, Set<string>>();
const presenceBus = new Map<string, Map<string, number>>();
const deliveryBus = new Map<string, Set<string>>();

const convKey = (conversationId: string): string => conversationId.trim().toLowerCase();

export const createLabPeerSignalsWirePorts = (): PeerSignalsWirePorts => ({
  publishTyping: async ({ conversationId, isTyping, fromPeerId }) => {
    const id = convKey(conversationId);
    const peer = fromPeerId.trim();
    if (!id || !peer) {
      throw new Error("conversationId and fromPeerId required");
    }
    const set = typingBus.get(id) ?? new Set<string>();
    if (isTyping) {
      set.add(peer);
    } else {
      set.delete(peer);
    }
    if (set.size === 0) {
      typingBus.delete(id);
    } else {
      typingBus.set(id, set);
    }
  },
  hydratePeerTyping: async ({ conversationId, excludePeerId }) => {
    const id = convKey(conversationId);
    const set = typingBus.get(id);
    if (!set || set.size === 0) {
      return false;
    }
    const exclude = excludePeerId?.trim();
    if (!exclude) {
      return set.size > 0;
    }
    for (const peer of set) {
      if (peer !== exclude) {
        return true;
      }
    }
    return false;
  },
  publishPresence: async ({ peerOrConversationId, lastSeenAtMs, fromPeerId }) => {
    const id = convKey(peerOrConversationId);
    const peer = fromPeerId.trim();
    if (!id || !peer) {
      throw new Error("peerOrConversationId and fromPeerId required");
    }
    const map = presenceBus.get(id) ?? new Map<string, number>();
    map.set(peer, lastSeenAtMs);
    presenceBus.set(id, map);
  },
  hydratePeerPresence: async ({ peerOrConversationId, excludePeerId }) => {
    const id = convKey(peerOrConversationId);
    const map = presenceBus.get(id);
    if (!map || map.size === 0) {
      return null;
    }
    const exclude = excludePeerId?.trim();
    let latest: number | null = null;
    for (const [peer, ms] of map) {
      if (exclude && peer === exclude) {
        continue;
      }
      if (latest === null || ms > latest) {
        latest = ms;
      }
    }
    return latest;
  },
  publishDeliveryReceipt: async ({ messageEventId, fromPeerId }) => {
    const id = messageEventId.trim();
    const peer = fromPeerId.trim();
    if (!id || !peer) {
      throw new Error("messageEventId and fromPeerId required");
    }
    const set = deliveryBus.get(id) ?? new Set<string>();
    set.add(peer);
    deliveryBus.set(id, set);
  },
  hydratePeerDelivery: async ({ messageEventId }) => {
    const id = messageEventId.trim();
    if (!id) {
      return false;
    }
    const set = deliveryBus.get(id);
    return Boolean(set && set.size > 0);
  },
});

export const resetLabPeerSignalsWireBus = (): void => {
  typingBus.clear();
  presenceBus.clear();
  deliveryBus.clear();
};
