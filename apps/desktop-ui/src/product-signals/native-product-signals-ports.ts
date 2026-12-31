/**
 * B5 — native product signals via HostEnginePort dm methods.
 * F1c drafts: device residue via composer-drafts helpers · ≠ draft sync Pass · ≠ SQLite invent.
 * ≠ typing/presence/push sync Pass · ≠ home ACK → delivered.
 */

import type { HostEnginePort } from "@obscur/engine-contracts";
import {
  clearAllComposerDrafts,
  clearComposerDraft,
  listComposerDraftIds,
  readComposerDraft,
  writeComposerDraft,
} from "../private-trust/composer-drafts";
import type { ProductSignalsPorts } from "./ports";

export const createNativeProductSignalsPorts = (params: Readonly<{
  host: HostEnginePort;
  profileId: string;
  windowLabel?: string;
}>): ProductSignalsPorts => {
  const scope = {
    profileId: params.profileId,
    windowLabel: params.windowLabel,
  };
  const profileId = params.profileId;

  const invoke = async (method: string, payload?: Record<string, unknown>) => {
    const result = await params.host.invoke({
      engine: "dm",
      method,
      scope,
      payload,
    });
    if (!result.ok) {
      throw new Error(result.errorMessage ?? result.errorCode ?? "product_signals_failed");
    }
    return result.data;
  };

  return {
    setTyping: async ({ conversationId, isTyping }) => {
      await invoke("setTyping", { conversationId, isTyping });
    },
    getTyping: async (conversationId) => {
      const data = await invoke("getTyping", { conversationId }) as {
        isTyping?: boolean;
      } | undefined;
      return data?.isTyping === true;
    },
    setPresence: async ({ peerOrConversationId, lastSeenAtMs }) => {
      await invoke("setPresence", { peerOrConversationId, lastSeenAtMs });
    },
    getPresence: async (peerOrConversationId) => {
      const data = await invoke("getPresence", { peerOrConversationId }) as {
        lastSeenAtMs?: number | null;
      } | undefined;
      const value = data?.lastSeenAtMs;
      return typeof value === "number" ? value : null;
    },
    wipePeerLocalThread: async (conversationId) => {
      const data = await invoke("wipePeerLocalThread", { conversationId }) as {
        deletedCount?: number;
      } | undefined;
      return typeof data?.deletedCount === "number" ? data.deletedCount : 0;
    },
    markDeliveredWithPeerReceipt: async ({ messageEventId, peerReceiptEvidence }) => {
      await invoke("markDeliveredWithPeerReceipt", {
        messageEventId,
        peerReceiptEvidence,
      });
    },
    registerPushToken: async (deviceToken) => {
      await invoke("registerPushToken", { deviceToken });
    },
    clearPushToken: async () => {
      await invoke("clearPushToken");
    },
    getPushToken: async () => {
      const data = await invoke("getPushToken") as {
        deviceToken?: string | null;
      } | undefined;
      const token = data?.deviceToken;
      return typeof token === "string" && token.trim() ? token : null;
    },
    setComposerDraft: async ({ conversationId, body }) => {
      writeComposerDraft(profileId, conversationId, body);
    },
    getComposerDraft: async (conversationId) => (
      readComposerDraft(profileId, conversationId)
    ),
    listComposerDraftIds: async () => listComposerDraftIds(profileId),
    clearComposerDraft: async (conversationId) => {
      clearComposerDraft(profileId, conversationId);
    },
    clearAllComposerDrafts: async () => {
      clearAllComposerDrafts(profileId);
    },
  };
};
