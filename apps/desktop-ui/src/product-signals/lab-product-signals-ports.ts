/**
 * B5 — lab in-memory product signals.
 * ≠ typing/presence/push sync Pass · ≠ delivered invent.
 */

import type { ProductSignalsPorts } from "./ports";

export const createLabProductSignalsPorts = (): ProductSignalsPorts => {
  const typing = new Map<string, boolean>();
  const presence = new Map<string, number>();
  /** F1c — conversationId (lower) → draft body · ≠ draft sync Pass. */
  const drafts = new Map<string, string>();
  let pushToken: string | null = null;

  const draftKey = (conversationId: string): string => conversationId.trim().toLowerCase();

  return {
    setTyping: async ({ conversationId, isTyping }) => {
      const id = conversationId.trim();
      if (!id) {
        throw new Error("conversationId required");
      }
      if (isTyping) {
        typing.set(id, true);
      } else {
        typing.delete(id);
      }
    },
    getTyping: async (conversationId) => typing.get(conversationId.trim()) === true,
    setPresence: async ({ peerOrConversationId, lastSeenAtMs }) => {
      const id = peerOrConversationId.trim();
      if (!id) {
        throw new Error("peerOrConversationId required");
      }
      presence.set(id, lastSeenAtMs);
    },
    getPresence: async (peerOrConversationId) => (
      presence.get(peerOrConversationId.trim()) ?? null
    ),
    wipePeerLocalThread: async (conversationId) => {
      if (!conversationId.trim()) {
        throw new Error("conversationId required");
      }
      // Lab has no durable thread — report 0 · ≠ remote wipe Pass.
      drafts.delete(draftKey(conversationId));
      return 0;
    },
    markDeliveredWithPeerReceipt: async ({ messageEventId, peerReceiptEvidence }) => {
      if (!messageEventId.trim()) {
        throw new Error("messageEventId required");
      }
      if (!peerReceiptEvidence) {
        throw new Error("delivered requires peerReceiptEvidence=true");
      }
    },
    registerPushToken: async (deviceToken) => {
      const token = deviceToken.trim();
      if (!token) {
        throw new Error("deviceToken required");
      }
      pushToken = token;
    },
    clearPushToken: async () => {
      pushToken = null;
    },
    getPushToken: async () => pushToken,
    setComposerDraft: async ({ conversationId, body }) => {
      const id = draftKey(conversationId);
      if (!id) {
        throw new Error("conversationId required");
      }
      if (!body.trim()) {
        drafts.delete(id);
        return;
      }
      drafts.set(id, body);
    },
    getComposerDraft: async (conversationId) => {
      const id = draftKey(conversationId);
      if (!id) {
        return "";
      }
      return drafts.get(id) ?? "";
    },
    listComposerDraftIds: async () => [...drafts.keys()],
    clearComposerDraft: async (conversationId) => {
      const id = draftKey(conversationId);
      if (!id) {
        throw new Error("conversationId required");
      }
      drafts.delete(id);
    },
    clearAllComposerDrafts: async () => {
      drafts.clear();
    },
  };
};
