/**
 * K38 / K58 / K60 — native DM store via HostEnginePort (outbox + tombstones).
 * Soft L3 invent / delivered invent not claimed.
 */

import type { HostEnginePort } from "@obscur/engine-contracts";
import {
  buildDmDeleteAllTombstonesRequest,
  buildDmDeleteMessageRequest,
  buildDmDeleteMessagesRequest,
  buildDmBumpOutboxAttemptRequest,
  buildDmEnqueueOutboxRequest,
  buildDmGetConversationRequest,
  buildDmGetOutboxRequest,
  buildDmGetThreadRequest,
  buildDmInsertMessageRequest,
  buildDmInsertTombstoneRequest,
  buildDmInsertTombstonesRequest,
  buildDmListConversationsRequest,
  buildDmListOutboxDueRequest,
  buildDmListTombstonesRequest,
  buildDmMarkConversationReadRequest,
  buildDmMarkConversationUnreadRequest,
  buildDmRemoveOutboxRequest,
  buildDmUpsertConversationRequest,
  type DmEnqueueOutboxPayload,
  type DmInsertMessagePayload,
  type DmInsertTombstonePayload,
  type DmUpsertConversationPayload,
} from "@obscur/engine-contracts";
import type {
  DmStoreConversationRow,
  DmStoreMessageRow,
  DmStoreOutboxRow,
  DmStorePorts,
  DmStoreTombstoneRow,
} from "./dm-store-ports";

type ConversationWire = Readonly<{
  id?: unknown;
  peer_pubkey?: unknown;
  last_event_id?: unknown;
  last_message_at?: unknown;
  last_plaintext_preview?: unknown;
  unread_count?: unknown;
}>;

type MessageWire = Readonly<{
  event_id?: unknown;
  conversation_id?: unknown;
  sender_pubkey?: unknown;
  recipient_pubkey?: unknown;
  plaintext?: unknown;
  kind?: unknown;
  created_at?: unknown;
  received_at?: unknown;
  is_outgoing?: unknown;
  reply_to_event_id?: unknown;
  has_attachment?: unknown;
}>;

type OutboxWire = Readonly<{
  message_event_id?: unknown;
  profile_id?: unknown;
  conversation_id?: unknown;
  next_attempt_at?: unknown;
  attempt_count?: unknown;
  last_error?: unknown;
}>;

type TombstoneWire = Readonly<{
  event_id?: unknown;
  profile_id?: unknown;
  deleted_at?: unknown;
  deleted_by?: unknown;
}>;

const mapConversation = (row: ConversationWire): DmStoreConversationRow | null => {
  const id = typeof row.id === "string" ? row.id.trim() : "";
  if (!id) {
    return null;
  }
  return {
    id,
    peerPubkey: typeof row.peer_pubkey === "string" ? row.peer_pubkey : "",
    lastEventId: typeof row.last_event_id === "string" ? row.last_event_id : null,
    lastMessageAt: typeof row.last_message_at === "number" ? row.last_message_at : null,
    lastPlaintextPreview:
      typeof row.last_plaintext_preview === "string" ? row.last_plaintext_preview : null,
    unreadCount: typeof row.unread_count === "number" ? row.unread_count : 0,
  };
};

const mapMessage = (row: MessageWire): DmStoreMessageRow | null => {
  const eventId = typeof row.event_id === "string" ? row.event_id.trim() : "";
  if (!eventId) {
    return null;
  }
  return {
    eventId,
    conversationId: typeof row.conversation_id === "string" ? row.conversation_id : "",
    senderPubkey: typeof row.sender_pubkey === "string" ? row.sender_pubkey : "",
    recipientPubkey: typeof row.recipient_pubkey === "string" ? row.recipient_pubkey : "",
    plaintext: typeof row.plaintext === "string" ? row.plaintext : "",
    kind: typeof row.kind === "number" ? row.kind : 0,
    createdAt: typeof row.created_at === "number" ? row.created_at : 0,
    receivedAt: typeof row.received_at === "number" ? row.received_at : 0,
    isOutgoing: row.is_outgoing === true,
    replyToEventId: typeof row.reply_to_event_id === "string" ? row.reply_to_event_id : null,
    hasAttachment: row.has_attachment === true,
  };
};

const mapOutbox = (row: OutboxWire): DmStoreOutboxRow | null => {
  const messageEventId = typeof row.message_event_id === "string"
    ? row.message_event_id.trim()
    : "";
  if (!messageEventId) {
    return null;
  }
  return {
    messageEventId,
    profileId: typeof row.profile_id === "string" ? row.profile_id : "",
    conversationId: typeof row.conversation_id === "string" ? row.conversation_id : "",
    nextAttemptAt: typeof row.next_attempt_at === "number" ? row.next_attempt_at : 0,
    attemptCount: typeof row.attempt_count === "number" ? row.attempt_count : 0,
    lastError: typeof row.last_error === "string" ? row.last_error : null,
  };
};

const mapTombstone = (row: TombstoneWire): DmStoreTombstoneRow | null => {
  const eventId = typeof row.event_id === "string" ? row.event_id.trim() : "";
  if (!eventId) {
    return null;
  }
  return {
    eventId,
    profileId: typeof row.profile_id === "string" ? row.profile_id : "",
    deletedAt: typeof row.deleted_at === "number" ? row.deleted_at : 0,
    deletedBy: typeof row.deleted_by === "string" ? row.deleted_by : "",
  };
};

export const createNativeDmStorePorts = (params: Readonly<{
  host: HostEnginePort;
  profileId: string;
  windowLabel?: string;
}>): DmStorePorts => ({
  listConversations: async () => {
    const result = await params.host.invoke(
      buildDmListConversationsRequest({
        profileId: params.profileId,
        windowLabel: params.windowLabel,
      }),
    );
    if (!result.ok) {
      throw new Error(
        result.errorMessage ?? result.errorCode ?? "dm.listConversations failed",
      );
    }
    const rows = Array.isArray(result.data) ? (result.data as ConversationWire[]) : [];
    return rows
      .map(mapConversation)
      .filter((row): row is DmStoreConversationRow => row !== null);
  },
  getConversation: async (conversationId: string) => {
    const result = await params.host.invoke(
      buildDmGetConversationRequest({
        profileId: params.profileId,
        windowLabel: params.windowLabel,
        payload: { conversationId },
      }),
    );
    if (!result.ok) {
      throw new Error(
        result.errorMessage ?? result.errorCode ?? "dm.getConversation failed",
      );
    }
    if (result.data == null) {
      return null;
    }
    return mapConversation(result.data as ConversationWire);
  },
  getThread: async ({ conversationId, limit, beforeReceivedAt }) => {
    const result = await params.host.invoke(
      buildDmGetThreadRequest({
        profileId: params.profileId,
        windowLabel: params.windowLabel,
        payload: {
          conversationId,
          ...(typeof limit === "number" ? { limit } : {}),
          ...(typeof beforeReceivedAt === "number" ? { beforeReceivedAt } : {}),
        },
      }),
    );
    if (!result.ok) {
      throw new Error(result.errorMessage ?? result.errorCode ?? "dm.getThread failed");
    }
    const rows = Array.isArray(result.data) ? (result.data as MessageWire[]) : [];
    return rows
      .map(mapMessage)
      .filter((row): row is DmStoreMessageRow => row !== null);
  },
  insertMessage: async (payload: DmInsertMessagePayload) => {
    const result = await params.host.invoke(
      buildDmInsertMessageRequest({
        profileId: params.profileId,
        windowLabel: params.windowLabel,
        payload,
      }),
    );
    if (!result.ok) {
      throw new Error(
        result.errorMessage ?? result.errorCode ?? "dm.insertMessage failed",
      );
    }
  },
  upsertConversation: async (payload: DmUpsertConversationPayload) => {
    const result = await params.host.invoke(
      buildDmUpsertConversationRequest({
        profileId: params.profileId,
        windowLabel: params.windowLabel,
        payload,
      }),
    );
    if (!result.ok) {
      throw new Error(
        result.errorMessage ?? result.errorCode ?? "dm.upsertConversation failed",
      );
    }
  },
  markConversationRead: async (conversationId: string) => {
    const result = await params.host.invoke(
      buildDmMarkConversationReadRequest({
        profileId: params.profileId,
        windowLabel: params.windowLabel,
        payload: { conversationId },
      }),
    );
    if (!result.ok) {
      throw new Error(
        result.errorMessage ?? result.errorCode ?? "dm.markConversationRead failed",
      );
    }
  },
  markConversationUnread: async (conversationId: string) => {
    const result = await params.host.invoke(
      buildDmMarkConversationUnreadRequest({
        profileId: params.profileId,
        windowLabel: params.windowLabel,
        payload: { conversationId },
      }),
    );
    if (!result.ok) {
      throw new Error(
        result.errorMessage ?? result.errorCode ?? "dm.markConversationUnread failed",
      );
    }
  },
  deleteMessage: async (eventId: string) => {
    const id = eventId.trim();
    if (!id) {
      throw new Error("Message id required");
    }
    const result = await params.host.invoke(
      buildDmDeleteMessageRequest({
        profileId: params.profileId,
        windowLabel: params.windowLabel,
        payload: { eventId: id },
      }),
    );
    if (!result.ok) {
      throw new Error(
        result.errorMessage ?? result.errorCode ?? "dm.deleteMessage failed",
      );
    }
  },
  deleteMessages: async (eventIds) => {
    const ids = eventIds.map((id) => id.trim()).filter((id) => id.length > 0);
    if (ids.length === 0) {
      return;
    }
    const result = await params.host.invoke(
      buildDmDeleteMessagesRequest({
        profileId: params.profileId,
        windowLabel: params.windowLabel,
        payload: { eventIds: ids },
      }),
    );
    if (!result.ok) {
      throw new Error(
        result.errorMessage ?? result.errorCode ?? "dm.deleteMessages failed",
      );
    }
  },
  // K58 — durable outbox enqueue/get (≠ delivered invent).
  enqueueOutbox: async (payload: DmEnqueueOutboxPayload) => {
    const result = await params.host.invoke(
      buildDmEnqueueOutboxRequest({
        profileId: params.profileId,
        windowLabel: params.windowLabel,
        payload,
      }),
    );
    if (!result.ok) {
      throw new Error(
        result.errorMessage ?? result.errorCode ?? "dm.enqueueOutbox failed",
      );
    }
  },
  getOutbox: async (messageEventId: string) => {
    const id = messageEventId.trim();
    if (!id) {
      throw new Error("Message event id required");
    }
    const result = await params.host.invoke(
      buildDmGetOutboxRequest({
        profileId: params.profileId,
        windowLabel: params.windowLabel,
        payload: { messageEventId: id },
      }),
    );
    if (!result.ok) {
      throw new Error(
        result.errorMessage ?? result.errorCode ?? "dm.getOutbox failed",
      );
    }
    if (result.data == null) {
      return null;
    }
    return mapOutbox(result.data as OutboxWire);
  },
  // K59 — outbox due / bump / remove (≠ delivered invent).
  listOutboxDue: async (opts) => {
    const result = await params.host.invoke(
      buildDmListOutboxDueRequest({
        profileId: params.profileId,
        windowLabel: params.windowLabel,
        payload: {
          nowMs: opts?.nowMs ?? Date.now(),
          limit: opts?.limit ?? 50,
        },
      }),
    );
    if (!result.ok) {
      throw new Error(
        result.errorMessage ?? result.errorCode ?? "dm.listOutboxDue failed",
      );
    }
    const rows = Array.isArray(result.data) ? (result.data as OutboxWire[]) : [];
    return rows
      .map(mapOutbox)
      .filter((row): row is DmStoreOutboxRow => row !== null);
  },
  bumpOutboxAttempt: async ({ messageEventId, nextAttemptAt, lastError }) => {
    const id = messageEventId.trim();
    if (!id) {
      throw new Error("Message event id required");
    }
    const result = await params.host.invoke(
      buildDmBumpOutboxAttemptRequest({
        profileId: params.profileId,
        windowLabel: params.windowLabel,
        payload: {
          messageEventId: id,
          nextAttemptAt,
          lastError: lastError ?? null,
        },
      }),
    );
    if (!result.ok) {
      throw new Error(
        result.errorMessage ?? result.errorCode ?? "dm.bumpOutboxAttempt failed",
      );
    }
  },
  removeOutbox: async (messageEventId: string) => {
    const id = messageEventId.trim();
    if (!id) {
      throw new Error("Message event id required");
    }
    const result = await params.host.invoke(
      buildDmRemoveOutboxRequest({
        profileId: params.profileId,
        windowLabel: params.windowLabel,
        payload: { messageEventId: id },
      }),
    );
    if (!result.ok) {
      throw new Error(
        result.errorMessage ?? result.errorCode ?? "dm.removeOutbox failed",
      );
    }
  },
  // K60 — tombstones (≠ peer remote wipe).
  listTombstones: async () => {
    const result = await params.host.invoke(
      buildDmListTombstonesRequest({
        profileId: params.profileId,
        windowLabel: params.windowLabel,
      }),
    );
    if (!result.ok) {
      throw new Error(
        result.errorMessage ?? result.errorCode ?? "dm.listTombstones failed",
      );
    }
    const rows = Array.isArray(result.data) ? (result.data as TombstoneWire[]) : [];
    return rows
      .map(mapTombstone)
      .filter((row): row is DmStoreTombstoneRow => row !== null);
  },
  insertTombstone: async (payload: DmInsertTombstonePayload) => {
    const result = await params.host.invoke(
      buildDmInsertTombstoneRequest({
        profileId: params.profileId,
        windowLabel: params.windowLabel,
        payload,
      }),
    );
    if (!result.ok) {
      throw new Error(
        result.errorMessage ?? result.errorCode ?? "dm.insertTombstone failed",
      );
    }
  },
  insertTombstones: async (records) => {
    if (records.length === 0) {
      return;
    }
    const result = await params.host.invoke(
      buildDmInsertTombstonesRequest({
        profileId: params.profileId,
        windowLabel: params.windowLabel,
        payload: { records },
      }),
    );
    if (!result.ok) {
      throw new Error(
        result.errorMessage ?? result.errorCode ?? "dm.insertTombstones failed",
      );
    }
  },
  deleteAllTombstones: async () => {
    const result = await params.host.invoke(
      buildDmDeleteAllTombstonesRequest({
        profileId: params.profileId,
        windowLabel: params.windowLabel,
      }),
    );
    if (!result.ok) {
      throw new Error(
        result.errorMessage ?? result.errorCode ?? "dm.deleteAllTombstones failed",
      );
    }
  },
});
