/**
 * Ingest carrier DM only when peer is a trusted contact.
 * Stranger inbound → refuse (no CRM upsert) · Soft L3 invent false · ≠ Nostr auto-contact.
 */

import { isTrustedContactForDial, normalizePeerPubkey, type TrustEdgeState } from "../trust/ports";
import type { DmCarrierMessage } from "./dm-carrier-codec";

export type IngestTrustedPeerDmResult =
  | Readonly<{ ok: true; message: DmCarrierMessage }>
  | Readonly<{ ok: false; reason: "not_addressed_to_self" | "not_trusted_contact" }>;

export const classifyInboundDmCarrier = (params: Readonly<{
  message: DmCarrierMessage;
  selfPeerId: string;
  /** CRM state of fromPeerId on this device. */
  fromPeerTrustState: TrustEdgeState | null | undefined;
}>): IngestTrustedPeerDmResult => {
  const self = normalizePeerPubkey(params.selfPeerId);
  const to = normalizePeerPubkey(params.message.toPeerId);
  if (!self || to !== self) {
    return { ok: false, reason: "not_addressed_to_self" };
  }
  if (!isTrustedContactForDial(params.fromPeerTrustState)) {
    return { ok: false, reason: "not_trusted_contact" };
  }
  return { ok: true, message: params.message };
};
