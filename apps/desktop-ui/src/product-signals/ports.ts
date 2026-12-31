/**
 * B5 — remaster optional product-signal ports.
 * ≠ typing/presence/push sync Pass · ≠ home ACK → delivered · ≠ Tor Verified.
 */

export type ProductSignalsPorts = Readonly<{
  setTyping: (params: Readonly<{
    conversationId: string;
    isTyping: boolean;
  }>) => Promise<void>;
  getTyping: (conversationId: string) => Promise<boolean>;
  setPresence: (params: Readonly<{
    peerOrConversationId: string;
    lastSeenAtMs: number;
  }>) => Promise<void>;
  getPresence: (peerOrConversationId: string) => Promise<number | null>;
  wipePeerLocalThread: (conversationId: string) => Promise<number>;
  markDeliveredWithPeerReceipt: (params: Readonly<{
    messageEventId: string;
    peerReceiptEvidence: boolean;
  }>) => Promise<void>;
  registerPushToken: (deviceToken: string) => Promise<void>;
  clearPushToken: () => Promise<void>;
  getPushToken: () => Promise<string | null>;
  /**
   * F1c — device-local composer draft residue · ≠ draft sync Pass.
   * Optional on older adapters; Home falls back to composer-drafts helpers.
   */
  setComposerDraft?: (params: Readonly<{
    conversationId: string;
    body: string;
  }>) => Promise<void>;
  getComposerDraft?: (conversationId: string) => Promise<string>;
  listComposerDraftIds?: () => Promise<ReadonlyArray<string>>;
  clearComposerDraft?: (conversationId: string) => Promise<void>;
  clearAllComposerDrafts?: () => Promise<void>;
}>;
