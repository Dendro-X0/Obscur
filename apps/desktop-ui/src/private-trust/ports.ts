import type {
  PrivateTrustProtocolId,
  PrivateTrustSendFaceResult,
} from "@obscur/private-trust-engine";

export type PrivateTrustConversationRow = Readonly<{
  id: string;
  peerLabel: string;
  preview: string;
  updatedAtUnixMs: number;
  /** K51 — optional kernel unread (native getConversation). CRM list may omit. */
  unreadCount?: number;
  /** Device-local avatar from CRM share card · ≠ invent remote avatar Pass. */
  avatarUrl?: string | null;
}>;

/** G4c-wire — quarantine pointer on a thread row (lab). ≠ live CAS/home delivery. */
export type PrivateTrustMessageAttachment = Readonly<{
  quarantineItemId: string;
  fileName: string;
  mimeType: string;
  contentAvailabilityState: "available" | "quarantined";
  byteLength: number;
}>;

export type PrivateTrustMessageRow = Readonly<{
  id: string;
  conversationId: string;
  body: string;
  direction: "in" | "out";
  sentAtUnixMs: number;
  /** Home ACK accepted ≠ delivered (Cut 0/1 T3). */
  deliveryStatus: "accepted" | "failed" | "pending";
  attachment?: PrivateTrustMessageAttachment;
  /** U18 — presentational edited-at chrome · ≠ edit sync Pass invent. */
  editedAtUnixMs?: number;
}>;

/**
 * Cut 3.3 / PT2 — thin home ports. Implementations must be PAL/kernel adapters,
 * never chat-state CRM / LS message queue authority.
 * `ensurePeerConversation` seeds a lab/native stub after Trust CRM upsert (DM ≠ contact).
 */
export type PrivateTrustHomePorts = Readonly<{
  resolveProtocolId: () => PrivateTrustProtocolId;
  setProtocolId: (protocolId: PrivateTrustProtocolId) => void;
  listConversations: () => Promise<ReadonlyArray<PrivateTrustConversationRow>>;
  /**
   * K51 — single conversation (native → DmStorePorts.getConversation).
   * ≠ CRM list authority · ≠ Soft L3 invent.
   */
  getConversation?: (conversationId: string) => Promise<PrivateTrustConversationRow | null>;
  /**
   * K58 — thread page; optional beforeReceivedAt for older page (native → DmStore getThread).
   * ≠ Soft L3 invent · ≠ delivered invent.
   */
  listMessages: (
    conversationId: string,
    opts?: Readonly<{ limit?: number; beforeReceivedAt?: number }>,
  ) => Promise<ReadonlyArray<PrivateTrustMessageRow>>;
  /**
   * Send via active carrier. Lab/kernel adapter owns T3 wire.
   * Caller must pass the active protocol — silent Nostr while private_dc is refused upstream.
   */
  sendDm: (params: Readonly<{
    conversationId: string;
    body: string;
    carrier: PrivateTrustProtocolId;
  }>) => Promise<PrivateTrustSendFaceResult>;
  /**
   * G4c-wire — place a quarantine item onto the thread as an attachment pointer.
   * Lab: local thread row. Native private_dc: T3 pointer wire (≠ peer blob CAS).
   * Matrix: attachment_wire_unready.
   */
  sendQuarantineAttachment?: (params: Readonly<{
    conversationId: string;
    attachment: PrivateTrustMessageAttachment;
    carrier: PrivateTrustProtocolId;
  }>) => Promise<PrivateTrustSendFaceResult>;
  /** Optional — lab creates an empty thread row after Trust upsert. */
  ensurePeerConversation?: (peerPubkey: string) => void | Promise<void>;
  /**
   * K44 — clear unread for a conversation (native → kernel; lab → local residue).
   * ≠ Soft L3 invent · ≠ push invent · ≠ Continuity invent.
   */
  markConversationRead?: (conversationId: string) => Promise<void>;
  /**
   * K53 — mark unread (native → kernel unread_count=1; lab → local residue).
   * ≠ Soft L3 invent · ≠ push invent · ≠ Continuity invent.
   */
  markConversationUnread?: (conversationId: string) => Promise<void>;
  /**
   * K52 — list conversation ids with unread (native → DmStore unread_count; lab → local residue).
   * ≠ Soft L3 invent · ≠ push invent · ≠ CRM list authority.
   */
  listUnreadConversationIds?: () => Promise<ReadonlyArray<string>>;
  /**
   * K49 — persist one inbound T3 envelope (native → package helper → kernel).
   * Lab: local inbound row (envelope-as-body stub). Matrix: refuse.
   * ≠ Soft L3 invent · ≠ live home pull Pass · ≠ delivered invent.
   */
  persistT3Inbound?: (params: Readonly<{
    conversationId: string;
    peerPubkey: string;
    envelope: string;
    eventId?: string;
  }>) => Promise<Readonly<{
    eventId: string;
    conversationId: string;
    plaintext: string;
  }>>;
  /**
   * K57 — batch inbound envelopes via persistT3Inbound (caller supplies envelopes).
   * ≠ Soft L3 invent · ≠ live home pull Pass · ≠ delivered invent.
   */
  receiveInboundEnvelopes?: (params: Readonly<{
    conversationId: string;
    peerPubkey: string;
    envelopes: ReadonlyArray<Readonly<{
      envelope: string;
      eventId?: string;
    }>>;
  }>) => Promise<ReadonlyArray<Readonly<{
    eventId: string;
    conversationId: string;
    plaintext: string;
  }>>>;
  /**
   * R53 — clear local message rows for one conversation on this device.
   * ≠ invent Soft L3 Pass · ≠ peer remote wipe · ≠ delivered invent.
   */
  clearLocalHistory?: (conversationId: string) => Promise<void>;
  /**
   * Leave contact / delete chat — drop local conversation + messages on this device.
   * ≠ invent Soft L3 Pass · ≠ peer remote wipe · ≠ delivered invent.
   */
  removeLocalConversation?: (conversationId: string) => Promise<void>;
  /**
   * R57 — delete one local message row on this device.
   * ≠ Continuity invent · Soft L3 invent false · peer publish is carrier wrap.
   */
  deleteLocalMessage?: (params: Readonly<{
    conversationId: string;
    messageId: string;
  }>) => Promise<void>;
  /**
   * Dual-profile — apply trusted peer delete to a thread row.
   * ≠ Continuity / delete-for-everyone Pass invent · Soft L3 invent false.
   */
  applyPeerMessageDelete?: (params: Readonly<{
    conversationId: string;
    messageId: string;
  }>) => Promise<Readonly<{
    messageId: string;
    applied: boolean;
  }>>;
  /**
   * F1b — rewrite one local outgoing message body on this device.
   * ≠ Continuity invent · Soft L3 invent false · peer publish is carrier wrap.
   */
  editLocalMessage?: (params: Readonly<{
    conversationId: string;
    messageId: string;
    body: string;
  }>) => Promise<Readonly<{
    messageId: string;
    editedAtUnixMs: number;
  }>>;
  /**
   * Dual-profile — apply trusted peer edit to a thread row (usually inbound).
   * ≠ Continuity / edit sync Pass invent · Soft L3 invent false.
   */
  applyPeerMessageEdit?: (params: Readonly<{
    conversationId: string;
    messageId: string;
    body: string;
    editedAtUnixMs?: number;
  }>) => Promise<Readonly<{
    messageId: string;
    editedAtUnixMs: number;
    applied: boolean;
  }>>;
}>;
