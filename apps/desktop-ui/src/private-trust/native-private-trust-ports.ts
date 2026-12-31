import type { HostEnginePort } from "@obscur/engine-contracts";
import {
  guardPrivateTrustSendFace,
  listPrivateTrustConversationsViaHost,
  persistT3Inbound as persistT3InboundViaHost,
  resolveActiveProtocolIdFromEvidence,
  sendPrivateTrustT3ViaHost,
  type DeliverHomeEnvelope,
  type PrivateTrustProtocolId,
} from "@obscur/private-trust-engine";
import { readAuthDoorShellLease } from "../auth/auth-door-shell-lease";
import { readSessionSigningKey } from "../auth/session-signing-key";
import { createRemasterMatrixPorts } from "../matrix";
import { sendRemasterNostrDm } from "./send-remaster-nostr-dm";
import type { RemasterNostrWire } from "./remaster-nostr-wire";
import { enrichCrmConversationsFromDmStore } from "../messaging/enrich-crm-list-from-dm-store";
import { listUnreadConversationIdsFromDmStore } from "../messaging/list-unread-from-dm-store";
import {
  mapDmStoreConversationToPrivateTrustRow,
  mapDmStoreMessageToPrivateTrustRow,
} from "../messaging/map-dm-store-to-private-trust";
import { createNativeDmStorePorts } from "../messaging/native-dm-store-ports";
import {
  reconcileOutboxAfterT3Send,
  wrapDeliverHomeEnvelopeWithOutbox,
} from "../messaging/wire-t3-send-outbox";
import { receiveInboundEnvelopes as receiveInboundEnvelopesBatch } from "./receive-inbound-envelopes";
import {
  attachmentWirePreview,
  decodeAttachmentWireV1,
  encodeAttachmentWireV1,
} from "./attachment-wire-v1";
import { isT3HdcEnvelope } from "./is-t3-hdc-envelope";
import {
  clearLocalMessageEdit,
  clearLocalMessageEditsForConversation,
  writeLocalMessageEdit,
} from "./local-message-edits";
import { persistCarrierPlaintextInbound } from "./persist-carrier-plaintext-inbound";
import type { PrivateTrustHomePorts } from "./ports";
import { S1_THREAD_PAGE_LIMIT } from "./s1-dm-budgets";

/**
 * Cut 4.2 / G4c-wire live / R53 / R57 / K39 — HostEnginePort + T3 + DmStorePorts thread.
 * MP1 matrix cleartext · G4c-wire live = T3 quarantine pointer (≠ peer blob CAS).
 * K39: non-Matrix threads via createNativeDmStorePorts · CRM list stays relationship_edge.
 * No apps/pwa feature imports. Home envelope delivery is injectable.
 */

export type CreateNativePrivateTrustHomePortsParams = Readonly<{
  host: HostEnginePort;
  profileId: string;
  windowLabel?: string;
  preferPrivateDc?: boolean;
  /** Required for private_dc send — Vite supplies lab/home client without pwa import. */
  deliverHomeEnvelope: DeliverHomeEnvelope;
  initialProtocolId?: PrivateTrustProtocolId | null;
  /** Obscur-Nostr send — optional pubkey resolver (defaults to AuthDoor shell lease). */
  resolveNostrSenderPubkey?: () => string | null;
  /** Inject remaster public-relay wire (tests). */
  nostrWire?: RemasterNostrWire;
}>;

export const createNativePrivateTrustHomePorts = (
  params: CreateNativePrivateTrustHomePortsParams,
): PrivateTrustHomePorts => {
  let storedProtocolId: PrivateTrustProtocolId | null = params.initialProtocolId ?? null;
  const preferPrivateDc = params.preferPrivateDc !== false;
  const matrix = createRemasterMatrixPorts({ profileId: params.profileId });
  const dmStore = createNativeDmStorePorts({
    host: params.host,
    profileId: params.profileId,
    windowLabel: params.windowLabel,
  });

  const resolveActive = (): PrivateTrustProtocolId => resolveActiveProtocolIdFromEvidence({
    storedProtocolId,
    preferPrivateDcWhenNoStored: preferPrivateDc,
  });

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
      // PT2 — CRM relationship_edge (trusted|pending). ≠ dm.listConversations authority.
      // K55 — best-effort DmStore enrich (preview / unread / updatedAt) without adding dm-only peers.
      const crmRows = await listPrivateTrustConversationsViaHost({
        host: params.host,
        profileId: params.profileId,
        windowLabel: params.windowLabel,
      });
      try {
        const dmRows = await dmStore.listConversations();
        return enrichCrmConversationsFromDmStore(crmRows, dmRows);
      } catch {
        return crmRows;
      }
    },
    // K51 — single-row via DmStorePorts (≠ CRM list · ≠ Soft L3 invent).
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
      const row = await dmStore.getConversation(id);
      return row ? mapDmStoreConversationToPrivateTrustRow(row) : null;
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
      // K39/K58/S1b — remaster hop via DmStorePorts · default page ≤200 · optional beforeReceivedAt.
      // Engine getThread is received_at DESC (page semantics). Remaster face is chronological
      // ASC (oldest top · newest bottom) — same convention as lab ports + donor message-queue.
      const rows = await dmStore.getThread({
        conversationId,
        limit: typeof opts?.limit === "number" ? opts.limit : S1_THREAD_PAGE_LIMIT,
        ...(typeof opts?.beforeReceivedAt === "number"
          ? { beforeReceivedAt: opts.beforeReceivedAt }
          : {}),
      });
      return rows.map((row) => {
        const mapped = mapDmStoreMessageToPrivateTrustRow(row);
        const attachment = decodeAttachmentWireV1(mapped.body);
        if (!attachment) {
          return mapped;
        }
        return {
          ...mapped,
          body: attachmentWirePreview(attachment),
          attachment,
        };
      }).reverse();
    },
    ensurePeerConversation: async (peerPubkey) => {
      if (resolveActive() === "matrix") {
        return;
      }
      const peer = peerPubkey.trim().toLowerCase();
      if (!peer) {
        return;
      }
      await dmStore.upsertConversation({
        id: peer,
        profile_id: params.profileId,
        peer_pubkey: peer,
        unread_count: 0,
      });
    },
    // K44 — kernel unread clear via DmStorePorts (≠ Soft L3 invent).
    markConversationRead: async (conversationId) => {
      if (resolveActive() === "matrix") {
        return;
      }
      const id = conversationId.trim();
      if (!id) {
        return;
      }
      await dmStore.markConversationRead(id);
    },
    // K53 — kernel unread set via DmStorePorts (≠ Soft L3 invent · ≠ push invent).
    markConversationUnread: async (conversationId) => {
      if (resolveActive() === "matrix") {
        return;
      }
      const id = conversationId.trim();
      if (!id) {
        return;
      }
      await dmStore.markConversationUnread(id);
    },
    // K52 — kernel unread ids via DmStore list (≠ Soft L3 invent · ≠ push invent).
    listUnreadConversationIds: async () => {
      if (resolveActive() === "matrix") {
        return [];
      }
      const rows = await dmStore.listConversations();
      return listUnreadConversationIdsFromDmStore(rows);
    },
    // K49 — inbound receive via package helper (≠ live home Pass · ≠ Soft L3 invent).
    // Sealed T3 → kernel open. Remaster DM carrier / Obscur-Nostr fanout → plaintext insert.
    persistT3Inbound: async ({ conversationId, peerPubkey, envelope, eventId }) => {
      if (resolveActive() === "matrix") {
        throw new Error("Matrix persistT3Inbound not on remaster face · ≠ Olm · ≠ live-HS invent");
      }
      if (isT3HdcEnvelope(envelope)) {
        return persistT3InboundViaHost({
          host: params.host,
          profileId: params.profileId,
          windowLabel: params.windowLabel,
          conversationId,
          peerPubkey,
          envelope,
          eventId,
        });
      }
      return persistCarrierPlaintextInbound({
        dmStore,
        profileId: params.profileId,
        conversationId,
        peerPubkey,
        plaintext: envelope,
        eventId,
        selfPubkey: readAuthDoorShellLease(params.profileId)?.publicKeyHex,
      });
    },
    // K57 — batch inbound via persistT3Inbound (≠ live home pull Pass).
    receiveInboundEnvelopes: async ({ conversationId, peerPubkey, envelopes }) => {
      if (resolveActive() === "matrix") {
        throw new Error("Matrix receiveInboundEnvelopes not on remaster face · ≠ Olm · ≠ live-HS invent");
      }
      const persistOne = async (row: Readonly<{
        conversationId: string;
        peerPubkey: string;
        envelope: string;
        eventId?: string;
      }>) => {
        if (isT3HdcEnvelope(row.envelope)) {
          return persistT3InboundViaHost({
            host: params.host,
            profileId: params.profileId,
            windowLabel: params.windowLabel,
            conversationId: row.conversationId,
            peerPubkey: row.peerPubkey,
            envelope: row.envelope,
            eventId: row.eventId,
          });
        }
        return persistCarrierPlaintextInbound({
          dmStore,
          profileId: params.profileId,
          conversationId: row.conversationId,
          peerPubkey: row.peerPubkey,
          plaintext: row.envelope,
          eventId: row.eventId,
          selfPubkey: readAuthDoorShellLease(params.profileId)?.publicKeyHex,
        });
      };
      return receiveInboundEnvelopesBatch({
        persistT3Inbound: persistOne,
        conversationId,
        peerPubkey,
        envelopes,
      });
    },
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
      if (carrier === "nostr") {
        const peer = conversationId.trim().toLowerCase();
        const plaintext = body.trim();
        if (!peer || !plaintext) {
          return {
            ok: false,
            reasonCode: "empty_body",
            error: "Message is empty",
          };
        }
        const senderPubkey = (
          params.resolveNostrSenderPubkey?.()
          ?? readAuthDoorShellLease(params.profileId)?.publicKeyHex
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
          profileId: params.profileId,
          conversationId: peer,
          body: plaintext,
          senderPubkey,
          wire: params.nostrWire,
          resolvePrivateKeyHex: () => readSessionSigningKey(params.profileId),
        });
        if (!published.ok || !published.messageId) {
          return published;
        }
        try {
          const messageId = published.messageId;
          const now = Date.now();
          await dmStore.insertMessage({
            event_id: messageId,
            profile_id: params.profileId,
            conversation_id: peer,
            sender_pubkey: senderPubkey,
            recipient_pubkey: peer,
            plaintext,
            kind: 4,
            created_at: Math.floor(now / 1000),
            received_at: now,
            is_outgoing: true,
            reply_to_event_id: null,
            has_attachment: false,
          });
          await dmStore.upsertConversation({
            id: peer,
            profile_id: params.profileId,
            peer_pubkey: peer,
            last_event_id: messageId,
            last_message_at: now,
            last_plaintext_preview: plaintext.slice(0, 80),
            unread_count: 0,
          });
          return {
            ok: true,
            messageId,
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
      if (carrier !== "private_dc") {
        return {
          ok: false,
          reasonCode: "send_failed",
          error: `Native Vite home send supports private_dc, matrix, or nostr (got ${carrier})`,
        };
      }
      try {
        // K59 — durable outbox around T3 deliver (≠ delivered invent).
        const deliverHomeEnvelope = wrapDeliverHomeEnvelopeWithOutbox({
          profileId: params.profileId,
          deliverHomeEnvelope: params.deliverHomeEnvelope,
          outbox: dmStore,
        });
        const sent = await sendPrivateTrustT3ViaHost({
          host: params.host,
          profileId: params.profileId,
          windowLabel: params.windowLabel,
          conversationId,
          peerPubkey: conversationId,
          plaintext: body.trim(),
          deliverHomeEnvelope,
        });
        await reconcileOutboxAfterT3Send({ outbox: dmStore, result: sent });
        return {
          ok: sent.deliveryStatus === "accepted",
          messageId: sent.messageId,
          deliveryStatus: sent.deliveryStatus,
          ...(sent.deliveryStatus === "failed"
            ? { reasonCode: "send_failed" as const, error: "Home ACK failed" }
            : {}),
        };
      } catch (error) {
        return {
          ok: false,
          reasonCode: "send_failed",
          error: error instanceof Error ? error.message : String(error),
        };
      }
    },
    clearLocalHistory: async (conversationId) => {
      const id = conversationId.trim();
      if (!id) {
        throw new Error("Conversation id required");
      }
      if (resolveActive() === "matrix") {
        throw new Error("Matrix clear-history not on remaster face · ≠ Olm · ≠ live-HS wipe");
      }
      // K50/K60 — tombstone then delete batch via DmStorePorts (≠ peer remote wipe).
      const rows = await dmStore.getThread({ conversationId: id });
      const eventIds = rows.map((row) => row.eventId).filter((eventId) => eventId.length > 0);
      const deletedAt = Date.now();
      await dmStore.insertTombstones(eventIds.map((event_id) => ({
        event_id,
        profile_id: params.profileId,
        deleted_at: deletedAt,
        deleted_by: "local",
      })));
      await dmStore.deleteMessages(eventIds);
      clearLocalMessageEditsForConversation(params.profileId, id);
    },
    removeLocalConversation: async (conversationId) => {
      const id = conversationId.trim();
      if (!id) {
        throw new Error("Conversation id required");
      }
      if (resolveActive() === "matrix") {
        throw new Error("Matrix remove-conversation not on remaster face · ≠ Olm · ≠ live-HS wipe");
      }
      // Native: wipe local messages; list membership follows CRM (Chats require trusted|muted).
      const rows = await dmStore.getThread({ conversationId: id });
      const eventIds = rows.map((row) => row.eventId).filter((eventId) => eventId.length > 0);
      if (eventIds.length > 0) {
        const deletedAt = Date.now();
        await dmStore.insertTombstones(eventIds.map((event_id) => ({
          event_id,
          profile_id: params.profileId,
          deleted_at: deletedAt,
          deleted_by: "local",
        })));
        await dmStore.deleteMessages(eventIds);
      }
      clearLocalMessageEditsForConversation(params.profileId, id);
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
      // K50/K60 — tombstone then delete via DmStorePorts (≠ peer remote wipe).
      await dmStore.insertTombstone({
        event_id: eventId,
        profile_id: params.profileId,
        deleted_at: Date.now(),
        deleted_by: "local",
      });
      await dmStore.deleteMessage(eventId);
      clearLocalMessageEdit(params.profileId, eventId);
    },
    // Dual-profile peer delete ingest · tombstone+delete · ≠ Continuity Pass invent.
    applyPeerMessageDelete: async ({ conversationId, messageId }) => {
      const id = conversationId.trim();
      const eventId = messageId.trim();
      if (!id || !eventId) {
        return { messageId: eventId, applied: false };
      }
      if (resolveActive() === "matrix") {
        return { messageId: eventId, applied: false };
      }
      try {
        await dmStore.insertTombstone({
          event_id: eventId,
          profile_id: params.profileId,
          deleted_at: Date.now(),
          deleted_by: "peer",
        });
        await dmStore.deleteMessage(eventId);
        clearLocalMessageEdit(params.profileId, eventId);
        return { messageId: eventId, applied: true };
      } catch {
        return { messageId: eventId, applied: false };
      }
    },
    editLocalMessage: async ({ conversationId, messageId, body }) => {
      const id = conversationId.trim();
      const eventId = messageId.trim();
      if (!id) {
        throw new Error("Conversation id required");
      }
      if (!eventId) {
        throw new Error("Message id required");
      }
      if (!body.trim()) {
        throw new Error("Body required");
      }
      if (resolveActive() === "matrix") {
        throw new Error("Matrix edit-message not on remaster face · ≠ Olm · ≠ edit sync Pass");
      }
      // F1b — device-local overlay residue · ≠ SQLite schema invent · ≠ edit sync Pass.
      const rows = await dmStore.getThread({ conversationId: id, limit: 500 });
      const found = rows.find((row) => row.eventId === eventId);
      if (!found) {
        throw new Error("Message not found");
      }
      if (!found.isOutgoing) {
        throw new Error("Only outgoing local messages can be edited");
      }
      const saved = writeLocalMessageEdit(params.profileId, {
        messageId: eventId,
        conversationId: id,
        body,
      });
      return { messageId: eventId, editedAtUnixMs: saved.editedAtUnixMs };
    },
    // Dual-profile peer edit ingest · residue overlay · ≠ Continuity Pass invent.
    applyPeerMessageEdit: async ({ conversationId, messageId, body, editedAtUnixMs }) => {
      const id = conversationId.trim();
      const eventId = messageId.trim();
      if (!id || !eventId || !body.trim()) {
        return { messageId: eventId, editedAtUnixMs: Date.now(), applied: false };
      }
      if (resolveActive() === "matrix") {
        return { messageId: eventId, editedAtUnixMs: Date.now(), applied: false };
      }
      const saved = writeLocalMessageEdit(params.profileId, {
        messageId: eventId,
        conversationId: id,
        body,
        editedAtUnixMs,
      });
      return { messageId: eventId, editedAtUnixMs: saved.editedAtUnixMs, applied: true };
    },
    sendQuarantineAttachment: async ({ conversationId, attachment, carrier }) => {
      const active = resolveActive();
      /**
       * Remaster stranger default face is nostr (`remasterPreferPrivateDc=false`) and
       * hides protocol chips (demoFace). att-v1 / T3 wire is private_dc-only —
       * allow private_dc placement while the compose face stays nostr.
       * Matrix still refused · ≠ Olm · productionDhtPass false.
       */
      const remasterNostrAttPath = carrier === "private_dc" && active === "nostr";
      if (carrier !== active && !remasterNostrAttPath) {
        return {
          ok: false,
          reasonCode: "send_failed",
          error: `Carrier ${carrier} does not match active face ${active}`,
        };
      }
      if (carrier === "matrix" || active === "matrix") {
        return {
          ok: false,
          reasonCode: "attachment_wire_unready",
          error: "Matrix attachment upload not on remaster face · ≠ Olm",
        };
      }
      if (carrier !== "private_dc") {
        return {
          ok: false,
          reasonCode: "attachment_wire_unready",
          error: `Native attachment wire supports private_dc only (got ${carrier})`,
        };
      }
      try {
        const plaintext = encodeAttachmentWireV1(attachment);
        // K59 — durable outbox around T3 attachment deliver (≠ delivered invent).
        const deliverHomeEnvelope = wrapDeliverHomeEnvelopeWithOutbox({
          profileId: params.profileId,
          deliverHomeEnvelope: params.deliverHomeEnvelope,
          outbox: dmStore,
        });
        const sent = await sendPrivateTrustT3ViaHost({
          host: params.host,
          profileId: params.profileId,
          windowLabel: params.windowLabel,
          conversationId,
          peerPubkey: conversationId,
          plaintext,
          deliverHomeEnvelope,
        });
        await reconcileOutboxAfterT3Send({ outbox: dmStore, result: sent });
        return {
          ok: sent.deliveryStatus === "accepted",
          messageId: sent.messageId,
          deliveryStatus: sent.deliveryStatus,
          ...(sent.deliveryStatus === "failed"
            ? { reasonCode: "send_failed" as const, error: "Home ACK failed" }
            : {}),
        };
      } catch (error) {
        return {
          ok: false,
          reasonCode: "send_failed",
          error: error instanceof Error ? error.message : String(error),
        };
      }
    },
  };
};
