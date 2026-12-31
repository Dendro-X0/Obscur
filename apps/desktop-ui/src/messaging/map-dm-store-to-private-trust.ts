/**
 * K39 / K51 — map DmStorePorts rows → remaster PrivateTrust rows.
 * Soft L3 invent / delivered invent not claimed.
 */

import type { DmStoreConversationRow, DmStoreMessageRow } from "./dm-store-ports";
import { isTrustCrmCarrierBody } from "../private-trust/dm-carrier-trust-crm";
import type {
  PrivateTrustConversationRow,
  PrivateTrustMessageRow,
} from "../private-trust/ports";

const shortPeerLabel = (peerPubkey: string, fallbackId: string): string => {
  const peer = peerPubkey.trim() || fallbackId.trim();
  if (peer.length <= 12) {
    return peer || "peer";
  }
  return `${peer.slice(0, 8)}…${peer.slice(-4)}`;
};

const facePreview = (raw: string | null | undefined): string => {
  const preview = (raw ?? "").trim();
  if (!preview || isTrustCrmCarrierBody(preview)) {
    return "conversation";
  }
  return preview;
};

/** K51 — single-row DM store → face conversation (includes kernel unreadCount). */
export const mapDmStoreConversationToPrivateTrustRow = (
  row: DmStoreConversationRow,
): PrivateTrustConversationRow => ({
  id: row.id,
  peerLabel: shortPeerLabel(row.peerPubkey, row.id),
  preview: facePreview(row.lastPlaintextPreview),
  updatedAtUnixMs: row.lastMessageAt ?? 0,
  unreadCount: row.unreadCount,
});

export const mapDmStoreMessageToPrivateTrustRow = (
  row: DmStoreMessageRow,
): PrivateTrustMessageRow => ({
  id: row.eventId,
  conversationId: row.conversationId,
  body: row.plaintext,
  direction: row.isOutgoing ? "out" : "in",
  sentAtUnixMs: row.receivedAt || row.createdAt,
  deliveryStatus: "accepted",
});
