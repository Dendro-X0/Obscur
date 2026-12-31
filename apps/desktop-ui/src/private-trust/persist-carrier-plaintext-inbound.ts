/**
 * Remaster DM carrier / Obscur-Nostr fanout inbound — plaintext insert.
 * Native persistT3Inbound is sealed-T3 + DR session only; carrier chat is plaintext.
 * Soft L3 invent false · accepted ≠ delivered.
 */

import type { DmStorePorts } from "../messaging/dm-store-ports";

export type PersistCarrierPlaintextInboundParams = Readonly<{
  dmStore: DmStorePorts;
  profileId: string;
  conversationId: string;
  peerPubkey: string;
  plaintext: string;
  eventId?: string;
  /** Optional self pubkey for recipient field · falls back to profileId. */
  selfPubkey?: string | null;
}>;

export type PersistCarrierPlaintextInboundResult = Readonly<{
  eventId: string;
  conversationId: string;
  plaintext: string;
}>;

export const persistCarrierPlaintextInbound = async (
  params: PersistCarrierPlaintextInboundParams,
): Promise<PersistCarrierPlaintextInboundResult> => {
  const conversationId = params.conversationId.trim().toLowerCase();
  const peerPubkey = params.peerPubkey.trim().toLowerCase();
  const plaintext = params.plaintext.trim();
  const profileId = params.profileId.trim();
  if (!conversationId || !peerPubkey || !plaintext || !profileId) {
    throw new Error("carrier_plaintext_inbound_params_required");
  }
  const eventId = (params.eventId?.trim()
    || `carrier-in-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`);
  const now = Date.now();
  const self = (params.selfPubkey ?? "").trim().toLowerCase() || profileId;
  await params.dmStore.insertMessage({
    event_id: eventId,
    profile_id: profileId,
    conversation_id: conversationId,
    sender_pubkey: peerPubkey,
    recipient_pubkey: self,
    plaintext,
    kind: 4,
    created_at: Math.floor(now / 1000),
    received_at: now,
    is_outgoing: false,
    reply_to_event_id: null,
    has_attachment: false,
  });
  const existing = await params.dmStore.getConversation(conversationId);
  await params.dmStore.upsertConversation({
    id: conversationId,
    profile_id: profileId,
    peer_pubkey: peerPubkey,
    last_event_id: eventId,
    last_message_at: now,
    last_plaintext_preview: plaintext.slice(0, 80),
    unread_count: Math.max(1, existing?.unreadCount ?? 0),
  });
  await params.dmStore.markConversationUnread(conversationId).catch(() => undefined);
  return { eventId, conversationId, plaintext };
};
