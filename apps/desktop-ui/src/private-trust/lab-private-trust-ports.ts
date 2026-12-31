import {
  guardPrivateTrustSendFace,
  resolveActiveProtocolIdFromEvidence,
  type PrivateTrustProtocolId,
} from "@obscur/private-trust-engine";
import { readSessionSigningKey } from "../auth/session-signing-key";
import { createRemasterMatrixPorts } from "../matrix";
import {
  listUnreadConversations,
  setConversationUnread,
} from "./conversation-unread";
import { dedupeThreadMessages } from "./dedupe-thread-messages";
import {
  attachmentWirePreview,
  decodeAttachmentWireV1,
} from "./attachment-wire-v1";
import {
  clearLocalMessageEdit,
  clearLocalMessageEditsForConversation,
  writeLocalMessageEdit,
} from "./local-message-edits";
import type {
  PrivateTrustConversationRow,
  PrivateTrustHomePorts,
  PrivateTrustMessageRow,
} from "./ports";
import { receiveInboundEnvelopes as receiveInboundEnvelopesBatch } from "./receive-inbound-envelopes";
import { S1_THREAD_PAGE_LIMIT } from "./s1-dm-budgets";
import { sendRemasterNostrDm } from "./send-remaster-nostr-dm";
import type { RemasterNostrWire } from "./remaster-nostr-wire";
import {
  readVitePrivateTrustResidue,
  snapshotVitePrivateTrustResidue,
  VITE_PRIVATE_TRUST_RESIDUE_CHANGED_EVENT,
  writeVitePrivateTrustResidue,
} from "./vite-private-trust-residue";

/**
 * Lab adapter for Cut 3.3 / PT2 L1 — not chat-state, not LS queue, not PDK.
 * Hub CX — optional vite residue across reload (≠ Soft L3 invent · ≠ delivered invent).
 * Empty default seed — conversations appear after Trust CRM upsert (or explicit seed).
 * MP1 / Olm product path tip — carrier === "matrix" → remaster CS + vodozemac · ≠ Olm Pass.
 * Obscur-Nostr face → remaster public-relay wire when session sk + relays present.
 */
export const createLabPrivateTrustHomePorts = (params?: Readonly<{
  preferPrivateDc?: boolean;
  profileId?: string;
  initialConversations?: ReadonlyArray<PrivateTrustConversationRow>;
  /** Obscur-Nostr sender pubkey (session identity). */
  resolveNostrSenderPubkey?: () => string | null;
  nostrWire?: RemasterNostrWire;
  /**
   * Hub CX — when true (default), hydrate/persist lab threads via vite residue.
   * Tests may set false for pure in-memory.
   */
  persistResidue?: boolean;
}>): PrivateTrustHomePorts => {
  let storedProtocolId: PrivateTrustProtocolId | null = null;
  const preferPrivateDc = params?.preferPrivateDc !== false;
  const profileId = params?.profileId?.trim() || "default";
  const persistResidue = params?.persistResidue !== false;
  const matrix = createRemasterMatrixPorts({ profileId });

  const conversations = new Map<string, PrivateTrustConversationRow>();
  const messages = new Map<string, PrivateTrustMessageRow[]>();

  if (persistResidue) {
    const residue = readVitePrivateTrustResidue(profileId);
    for (const row of residue.conversations) {
      conversations.set(row.id, row);
    }
    for (const [id, rows] of Object.entries(residue.messagesByConversation)) {
      messages.set(id, [...rows]);
    }
  }

  const seed = params?.initialConversations ?? [];
  for (const row of seed) {
    conversations.set(row.id, row);
    if (!messages.has(row.id)) {
      messages.set(row.id, []);
    }
  }

  // PP2 — identity recreate clears LS; flush module-level Maps so chats do not haunt.
  if (typeof window !== "undefined" && persistResidue) {
    window.addEventListener(VITE_PRIVATE_TRUST_RESIDUE_CHANGED_EVENT, (event) => {
      const detail = (event as CustomEvent<{ profileId?: string; cleared?: boolean }>).detail;
      if (!detail?.cleared) {
        return;
      }
      if ((detail.profileId ?? "default") !== profileId) {
        return;
      }
      conversations.clear();
      messages.clear();
    });
  }

  const persist = (): void => {
    if (!persistResidue) {
      return;
    }
    writeVitePrivateTrustResidue(
      profileId,
      snapshotVitePrivateTrustResidue({ conversations, messages }),
    );
  };

  const resolveActive = (): PrivateTrustProtocolId => resolveActiveProtocolIdFromEvidence({
    storedProtocolId,
    preferPrivateDcWhenNoStored: preferPrivateDc,
  });

  const ensurePeerConversation = (peerPubkey: string): void => {
    if (resolveActive() === "matrix") {
      return;
    }
    const id = peerPubkey.trim().toLowerCase();
    if (!id || conversations.has(id)) {
      return;
    }
    conversations.set(id, {
      id,
      peerLabel: id.length <= 12 ? id : `${id.slice(0, 8)}…${id.slice(-4)}`,
      preview: "trusted",
      updatedAtUnixMs: Date.now(),
    });
    messages.set(id, []);
    persist();
  };

  // K49/K57 — shared lab inbound persist (envelope-as-body stub).
  const persistLabInbound = async (params: Readonly<{
    conversationId: string;
    peerPubkey: string;
    envelope: string;
    eventId?: string;
  }>) => {
    if (resolveActive() === "matrix") {
      throw new Error("Matrix persistT3Inbound not on remaster face · ≠ Olm · ≠ live-HS invent");
    }
    const id = params.conversationId.trim() || params.peerPubkey.trim().toLowerCase();
    if (!id) {
      throw new Error("Conversation id required");
    }
    const sealed = params.envelope.trim();
    if (!sealed) {
      throw new Error("Envelope required");
    }
    ensurePeerConversation(id);
    const messageId = (params.eventId?.trim() || `lab-in-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`);
    const thread = messages.get(id) ?? [];
    // MB1b — same eventId must INSERT OR IGNORE (native kernel parity).
    // Nostr subscribe redelivery was appending ghosts with fresh Date.now stamps.
    const existing = thread.find((row) => row.id === messageId);
    if (existing) {
      return {
        eventId: messageId,
        conversationId: id,
        plaintext: existing.body,
      };
    }
    const row: PrivateTrustMessageRow = {
      id: messageId,
      conversationId: id,
      body: sealed,
      direction: "in",
      sentAtUnixMs: Date.now(),
      deliveryStatus: "accepted",
    };
    thread.push(row);
    messages.set(id, thread);
    const conversation = conversations.get(id)!;
    conversations.set(id, {
      ...conversation,
      preview: sealed.slice(0, 80),
      updatedAtUnixMs: row.sentAtUnixMs,
    });
    persist();
    return {
      eventId: messageId,
      conversationId: id,
      plaintext: sealed,
    };
  };

  return {
    resolveProtocolId: resolveActive,
    setProtocolId: (protocolId) => {
      storedProtocolId = protocolId;
    },
    listConversations: async () => {
      if (resolveActive() === "matrix") {
        if (!matrix.hasSession()) {
          return [];
        }
        const rooms = await matrix.listRooms();
        return rooms.map((room) => ({
          id: room.id,
          peerLabel: room.title,
          preview: room.preview,
          updatedAtUnixMs: room.updatedAtUnixMs,
        }));
      }
      return Array.from(conversations.values()).sort(
        (a, b) => b.updatedAtUnixMs - a.updatedAtUnixMs,
      );
    },
    // K51 — single-row lab map (≠ Soft L3 invent).
    getConversation: async (conversationId) => {
      const id = conversationId.trim();
      if (!id) {
        return null;
      }
      if (resolveActive() === "matrix") {
        if (!matrix.hasSession()) {
          return null;
        }
        const rooms = await matrix.listRooms();
        const room = rooms.find((row) => row.id === id);
        if (!room) {
          return null;
        }
        return {
          id: room.id,
          peerLabel: room.title,
          preview: room.preview,
          updatedAtUnixMs: room.updatedAtUnixMs,
        };
      }
      return conversations.get(id) ?? conversations.get(id.toLowerCase()) ?? null;
    },
    listMessages: async (conversationId, opts) => {
      if (resolveActive() === "matrix") {
        if (!matrix.hasSession()) {
          return [];
        }
        const rows = await matrix.listMessages(conversationId);
        return rows.map((row) => ({
          id: row.id,
          conversationId: row.roomId,
          body: row.body,
          direction: row.direction,
          sentAtUnixMs: row.sentAtUnixMs,
          deliveryStatus: "accepted" as const,
        }));
      }
      // K58 — lab filters by beforeReceivedAt when present (≠ Soft L3 invent).
      const raw = messages.get(conversationId) ?? [];
      // MB1b — compact historical ghosts from pre-dedupe lab residue.
      const compacted = dedupeThreadMessages(raw);
      if (compacted.length !== raw.length) {
        messages.set(conversationId, compacted);
        persist();
      }
      let rows = [...compacted];
      if (typeof opts?.beforeReceivedAt === "number") {
        const before = opts.beforeReceivedAt;
        rows = rows.filter((row) => row.sentAtUnixMs < before);
      }
      // S1b — default page ≤200 when caller omits limit · ≠ Soft L3 invent.
      const limit = typeof opts?.limit === "number" && opts.limit >= 0
        ? opts.limit
        : S1_THREAD_PAGE_LIMIT;
      rows = rows.slice(-limit);
      // G4c-wire — decode att-v1 inbound envelopes into attachment chips (native parity).
      return rows.map((row) => {
        if (row.attachment) {
          return row;
        }
        const attachment = decodeAttachmentWireV1(row.body);
        if (!attachment) {
          return row;
        }
        return {
          ...row,
          body: attachmentWirePreview(attachment),
          attachment,
        };
      });
    },
    ensurePeerConversation,
    // K44 — lab clears local unread residue (≠ Soft L3 invent · ≠ push invent).
    markConversationRead: async (conversationId) => {
      const id = conversationId.trim();
      if (!id) {
        return;
      }
      setConversationUnread(profileId, id, false);
    },
    // K53 — lab sets local unread residue (≠ Soft L3 invent · ≠ push invent).
    markConversationUnread: async (conversationId) => {
      const id = conversationId.trim();
      if (!id) {
        return;
      }
      setConversationUnread(profileId, id, true);
    },
    // K52 — lab unread ids from local residue (≠ Soft L3 invent · ≠ push invent).
    listUnreadConversationIds: async () => listUnreadConversations(profileId),
    // K49 — lab inbound stub (envelope-as-body · ≠ T3 open Pass · ≠ Soft L3 invent).
    persistT3Inbound: persistLabInbound,
    // K57 — batch inbound via lab persist (≠ live home pull Pass).
    receiveInboundEnvelopes: async ({ conversationId, peerPubkey, envelopes }) => (
      receiveInboundEnvelopesBatch({
        persistT3Inbound: persistLabInbound,
        conversationId,
        peerPubkey,
        envelopes,
      })
    ),
    sendDm: async ({ conversationId, body, carrier }) => {
      const active = resolveActive();
      const guarded = guardPrivateTrustSendFace({
        activeProtocolId: active,
        requestedCarrier: carrier,
        body,
      });
      if (guarded) {
        return guarded;
      }
      if (carrier !== active) {
        return {
          ok: false,
          reasonCode: "send_failed",
          error: `Carrier ${carrier} does not match active face ${active}`,
        };
      }
      if (carrier === "matrix") {
        if (!matrix.hasSession()) {
          return {
            ok: false,
            reasonCode: "send_failed",
            error: "Matrix: no session — Settings → Matrix",
          };
        }
        try {
          const sent = await matrix.sendText({
            roomId: conversationId,
            body: body.trim(),
          });
          return {
            ok: true,
            messageId: sent.eventId,
            deliveryStatus: "accepted",
          };
        } catch (error) {
          return {
            ok: false,
            reasonCode: "send_failed",
            error: error instanceof Error ? error.message : String(error),
          };
        }
      }
      // CRM merge can show a peer before lab Map seed (residue boot / edge-only fill).
      // Normalize + ensure so Accept→Chats→send does not fail closed as "Unknown conversation".
      const peerConversationId = conversationId.trim().toLowerCase();
      if (!peerConversationId) {
        return { ok: false, reasonCode: "send_failed", error: "Unknown conversation" };
      }
      ensurePeerConversation(peerConversationId);
      const conversation = conversations.get(peerConversationId);
      if (!conversation) {
        return { ok: false, reasonCode: "send_failed", error: "Unknown conversation" };
      }

      let messageId = `lab-msg-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
      if (carrier === "nostr") {
        const senderPubkey = (
          params?.resolveNostrSenderPubkey?.()
          ?? ""
        ).trim().toLowerCase();
        if (!senderPubkey) {
          return {
            ok: false,
            reasonCode: "send_failed",
            error: "Nostr: unlock session required · Settings → Obscur-Nostr relays",
          };
        }
        const published = await sendRemasterNostrDm({
          profileId,
          conversationId: peerConversationId,
          body,
          senderPubkey,
          wire: params?.nostrWire,
          resolvePrivateKeyHex: () => readSessionSigningKey(profileId),
        });
        if (!published.ok) {
          return published;
        }
        messageId = published.messageId ?? messageId;
      }

      const row: PrivateTrustMessageRow = {
        id: messageId,
        conversationId: peerConversationId,
        body: body.trim(),
        direction: "out",
        sentAtUnixMs: Date.now(),
        deliveryStatus: "accepted",
      };
      const thread = messages.get(peerConversationId) ?? [];
      thread.push(row);
      messages.set(peerConversationId, thread);
      conversations.set(peerConversationId, {
        ...conversation,
        preview: row.body,
        updatedAtUnixMs: row.sentAtUnixMs,
      });
      persist();
      return {
        ok: true,
        messageId,
        deliveryStatus: "accepted",
      };
    },
    clearLocalHistory: async (conversationId) => {
      const id = conversationId.trim();
      if (!id) {
        throw new Error("Conversation id required");
      }
      if (resolveActive() === "matrix") {
        throw new Error("Matrix clear-history not on remaster face · ≠ Olm · ≠ live-HS wipe");
      }
      if (!conversations.has(id)) {
        throw new Error("Conversation not found");
      }
      messages.set(id, []);
      clearLocalMessageEditsForConversation(profileId, id);
      const conversation = conversations.get(id)!;
      conversations.set(id, {
        ...conversation,
        preview: "cleared locally",
        updatedAtUnixMs: Date.now(),
      });
      persist();
    },
    removeLocalConversation: async (conversationId) => {
      const id = conversationId.trim().toLowerCase();
      if (!id) {
        throw new Error("Conversation id required");
      }
      if (resolveActive() === "matrix") {
        throw new Error("Matrix remove-conversation not on remaster face · ≠ Olm · ≠ live-HS wipe");
      }
      conversations.delete(id);
      messages.delete(id);
      clearLocalMessageEditsForConversation(profileId, id);
      persist();
    },
    deleteLocalMessage: async ({ conversationId, messageId }) => {
      const id = conversationId.trim();
      const eventId = messageId.trim();
      if (!id) {
        throw new Error("Conversation id required");
      }
      if (!eventId) {
        throw new Error("Message id required");
      }
      if (resolveActive() === "matrix") {
        throw new Error("Matrix delete-message not on remaster face · ≠ Olm · ≠ live-HS wipe");
      }
      if (!conversations.has(id)) {
        throw new Error("Conversation not found");
      }
      const thread = messages.get(id) ?? [];
      const next = thread.filter((row) => row.id !== eventId);
      if (next.length === thread.length) {
        throw new Error("Message not found");
      }
      messages.set(id, next);
      clearLocalMessageEdit(profileId, eventId);
      const conversation = conversations.get(id)!;
      const last = next[next.length - 1];
      conversations.set(id, {
        ...conversation,
        preview: last?.body ?? "cleared locally",
        updatedAtUnixMs: Date.now(),
      });
      persist();
    },
    // Dual-profile peer delete ingest · ≠ Continuity / delete-for-everyone Pass invent.
    applyPeerMessageDelete: async ({ conversationId, messageId }) => {
      const id = conversationId.trim().toLowerCase();
      const eventId = messageId.trim();
      if (!id || !eventId) {
        return { messageId: eventId, applied: false };
      }
      if (resolveActive() === "matrix") {
        return { messageId: eventId, applied: false };
      }
      if (!conversations.has(id)) {
        return { messageId: eventId, applied: false };
      }
      const thread = messages.get(id) ?? [];
      const next = thread.filter((row) => row.id !== eventId);
      if (next.length === thread.length) {
        return { messageId: eventId, applied: false };
      }
      messages.set(id, next);
      clearLocalMessageEdit(profileId, eventId);
      const conversation = conversations.get(id)!;
      const last = next[next.length - 1];
      conversations.set(id, {
        ...conversation,
        preview: last?.body ?? "cleared locally",
        updatedAtUnixMs: Date.now(),
      });
      persist();
      return { messageId: eventId, applied: true };
    },
    editLocalMessage: async ({ conversationId, messageId, body }) => {
      const id = conversationId.trim();
      const eventId = messageId.trim();
      const nextBody = body;
      if (!id) {
        throw new Error("Conversation id required");
      }
      if (!eventId) {
        throw new Error("Message id required");
      }
      if (!nextBody.trim()) {
        throw new Error("Body required");
      }
      if (resolveActive() === "matrix") {
        throw new Error("Matrix edit-message not on remaster face · ≠ Olm · ≠ Continuity invent");
      }
      if (!conversations.has(id)) {
        throw new Error("Conversation not found");
      }
      const thread = messages.get(id) ?? [];
      const index = thread.findIndex((row) => row.id === eventId);
      if (index < 0) {
        throw new Error("Message not found");
      }
      const current = thread[index]!;
      if (current.direction !== "out") {
        throw new Error("Only outgoing local messages can be edited");
      }
      const saved = writeLocalMessageEdit(profileId, {
        messageId: eventId,
        conversationId: id,
        body: nextBody,
      });
      const nextRow = {
        ...current,
        body: saved.body,
        editedAtUnixMs: saved.editedAtUnixMs,
      };
      const nextThread = [...thread];
      nextThread[index] = nextRow;
      messages.set(id, nextThread);
      const conversation = conversations.get(id)!;
      const last = nextThread[nextThread.length - 1];
      conversations.set(id, {
        ...conversation,
        preview: last?.body ?? conversation.preview,
        updatedAtUnixMs: saved.editedAtUnixMs,
      });
      persist();
      return { messageId: eventId, editedAtUnixMs: saved.editedAtUnixMs };
    },
    // Dual-profile peer edit ingest · inbound row rewrite · ≠ Continuity Pass invent.
    applyPeerMessageEdit: async ({ conversationId, messageId, body, editedAtUnixMs }) => {
      const id = conversationId.trim().toLowerCase();
      const eventId = messageId.trim();
      const nextBody = body;
      if (!id || !eventId || !nextBody.trim()) {
        return { messageId: eventId, editedAtUnixMs: Date.now(), applied: false };
      }
      if (resolveActive() === "matrix") {
        return { messageId: eventId, editedAtUnixMs: Date.now(), applied: false };
      }
      ensurePeerConversation(id);
      const thread = messages.get(id) ?? [];
      const index = thread.findIndex((row) => row.id === eventId);
      if (index < 0) {
        // Residue only — row may arrive later; applyLocalMessageEdits still overlays.
        const saved = writeLocalMessageEdit(profileId, {
          messageId: eventId,
          conversationId: id,
          body: nextBody,
          editedAtUnixMs,
        });
        return { messageId: eventId, editedAtUnixMs: saved.editedAtUnixMs, applied: false };
      }
      const current = thread[index]!;
      const saved = writeLocalMessageEdit(profileId, {
        messageId: eventId,
        conversationId: id,
        body: nextBody,
        editedAtUnixMs,
      });
      const nextRow = {
        ...current,
        body: saved.body,
        editedAtUnixMs: saved.editedAtUnixMs,
      };
      const nextThread = [...thread];
      nextThread[index] = nextRow;
      messages.set(id, nextThread);
      const conversation = conversations.get(id)!;
      const last = nextThread[nextThread.length - 1];
      conversations.set(id, {
        ...conversation,
        preview: last?.body ?? conversation.preview,
        updatedAtUnixMs: saved.editedAtUnixMs,
      });
      persist();
      return { messageId: eventId, editedAtUnixMs: saved.editedAtUnixMs, applied: true };
    },
    sendQuarantineAttachment: async ({ conversationId, attachment, carrier }) => {
      const active = resolveActive();
      if (carrier !== active) {
        return {
          ok: false,
          reasonCode: "send_failed",
          error: `Carrier ${carrier} does not match active face ${active}`,
        };
      }
      if (carrier === "matrix") {
        return {
          ok: false,
          reasonCode: "attachment_wire_unready",
          error: "Matrix attachment upload not on remaster face · ≠ Olm",
        };
      }
      const peerConversationId = conversationId.trim().toLowerCase();
      if (!peerConversationId) {
        return { ok: false, reasonCode: "send_failed", error: "Unknown conversation" };
      }
      ensurePeerConversation(peerConversationId);
      const conversation = conversations.get(peerConversationId);
      if (!conversation) {
        return { ok: false, reasonCode: "send_failed", error: "Unknown conversation" };
      }
      const messageId = `lab-att-${Date.now()}`;
      const body = `Attachment: ${attachment.fileName}`;
      const row: PrivateTrustMessageRow = {
        id: messageId,
        conversationId: peerConversationId,
        body,
        direction: "out",
        sentAtUnixMs: Date.now(),
        deliveryStatus: "accepted",
        attachment,
      };
      const thread = messages.get(peerConversationId) ?? [];
      thread.push(row);
      messages.set(peerConversationId, thread);
      conversations.set(peerConversationId, {
        ...conversation,
        preview: body,
        updatedAtUnixMs: row.sentAtUnixMs,
      });
      persist();
      return {
        ok: true,
        messageId,
        deliveryStatus: "accepted",
      };
    },
  };
};
