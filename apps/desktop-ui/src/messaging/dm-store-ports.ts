/**
 * K38–K60 — remaster DM store ports (thread · mark · delete · outbox · tombstones).
 * HostEnginePort only · ≠ Soft L3 invent · ≠ delivered invent · ≠ MainShell.
 */

import type {
  DmEnqueueOutboxPayload,
  DmInsertMessagePayload,
  DmInsertTombstonePayload,
  DmUpsertConversationPayload,
} from "@obscur/engine-contracts";

export type DmStoreConversationRow = Readonly<{
  id: string;
  peerPubkey: string;
  lastEventId: string | null;
  lastMessageAt: number | null;
  lastPlaintextPreview: string | null;
  unreadCount: number;
}>;

export type DmStoreMessageRow = Readonly<{
  eventId: string;
  conversationId: string;
  senderPubkey: string;
  recipientPubkey: string;
  plaintext: string;
  kind: number;
  createdAt: number;
  receivedAt: number;
  isOutgoing: boolean;
  replyToEventId: string | null;
  hasAttachment: boolean;
}>;

/** K58 — outbox row (mirrors OutboxRecord snake_case wire → camelCase face). */
export type DmStoreOutboxRow = Readonly<{
  messageEventId: string;
  profileId: string;
  conversationId: string;
  nextAttemptAt: number;
  attemptCount: number;
  lastError: string | null;
}>;

export type DmStorePorts = Readonly<{
  listConversations: () => Promise<ReadonlyArray<DmStoreConversationRow>>;
  /** K47 — single conversation or null. */
  getConversation: (conversationId: string) => Promise<DmStoreConversationRow | null>;
  getThread: (params: Readonly<{
    conversationId: string;
    limit?: number;
    beforeReceivedAt?: number;
  }>) => Promise<ReadonlyArray<DmStoreMessageRow>>;
  insertMessage: (payload: DmInsertMessagePayload) => Promise<void>;
  upsertConversation: (payload: DmUpsertConversationPayload) => Promise<void>;
  /** K43 — clear kernel unread_count (≠ localStorage unread invent). */
  markConversationRead: (conversationId: string) => Promise<void>;
  /** K53 — set kernel unread_count to 1 when 0 (≠ Soft L3 invent). */
  markConversationUnread: (conversationId: string) => Promise<void>;
  /** K50 — delete one local message row (≠ peer remote wipe). */
  deleteMessage: (eventId: string) => Promise<void>;
  /** K50 — batch delete local message rows (≠ peer remote wipe). */
  deleteMessages: (eventIds: ReadonlyArray<string>) => Promise<void>;
  /** K58 — enqueue durable send outbox (≠ delivered invent). */
  enqueueOutbox: (payload: DmEnqueueOutboxPayload) => Promise<void>;
  /** K58 — get one outbox row or null (≠ delivered invent). */
  getOutbox: (messageEventId: string) => Promise<DmStoreOutboxRow | null>;
  /** K59 — list due outbox rows (≠ delivered invent). */
  listOutboxDue: (params?: Readonly<{ nowMs?: number; limit?: number }>) => Promise<ReadonlyArray<DmStoreOutboxRow>>;
  /** K59 — schedule next attempt (≠ delivered invent). */
  bumpOutboxAttempt: (params: Readonly<{
    messageEventId: string;
    nextAttemptAt: number;
    lastError?: string | null;
  }>) => Promise<void>;
  /** K59 — drop outbox row (≠ delivered invent · ≠ peer wipe). */
  removeOutbox: (messageEventId: string) => Promise<void>;
  /** K60 — list delete markers (≠ peer remote wipe). */
  listTombstones: () => Promise<ReadonlyArray<DmStoreTombstoneRow>>;
  /** K60 — insert one tombstone (≠ peer remote wipe). */
  insertTombstone: (payload: DmInsertTombstonePayload) => Promise<void>;
  /** K60 — batch insert tombstones (≠ peer remote wipe). */
  insertTombstones: (records: ReadonlyArray<DmInsertTombstonePayload>) => Promise<void>;
  /** K60 — wipe all tombstones for profile (≠ peer remote wipe). */
  deleteAllTombstones: () => Promise<void>;
}>;

/** K60 — tombstone row (snake_case wire → camelCase face). */
export type DmStoreTombstoneRow = Readonly<{
  eventId: string;
  profileId: string;
  deletedAt: number;
  deletedBy: string;
}>;
