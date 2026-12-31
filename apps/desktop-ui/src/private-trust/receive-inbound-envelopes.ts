/**
 * K57 — batch persist inbound T3 envelopes via PrivateTrustHomePorts.persistT3Inbound.
 * ≠ live home pull Pass · ≠ Soft L3 invent · ≠ delivered invent.
 */

import { isTrustCrmCarrierBody } from "./dm-carrier-trust-crm";

export type InboundEnvelopeInput = Readonly<{
  envelope: string;
  eventId?: string;
}>;

export type InboundEnvelopePersisted = Readonly<{
  eventId: string;
  conversationId: string;
  plaintext: string;
}>;

export type PersistT3InboundFn = (params: Readonly<{
  conversationId: string;
  peerPubkey: string;
  envelope: string;
  eventId?: string;
}>) => Promise<InboundEnvelopePersisted>;

export const receiveInboundEnvelopes = async (params: Readonly<{
  persistT3Inbound: PersistT3InboundFn;
  conversationId: string;
  peerPubkey: string;
  envelopes: ReadonlyArray<InboundEnvelopeInput>;
}>): Promise<ReadonlyArray<InboundEnvelopePersisted>> => {
  const conversationId = params.conversationId.trim();
  const peerPubkey = params.peerPubkey.trim();
  if (!conversationId) {
    throw new Error("Conversation id required");
  }
  if (!peerPubkey) {
    throw new Error("Peer pubkey required");
  }
  const out: InboundEnvelopePersisted[] = [];
  for (const row of params.envelopes) {
    const envelope = row.envelope.trim();
    if (!envelope) {
      continue;
    }
    // CRM invite/lifecycle must not land as chat rows (carrier CRM bus owns those).
    if (isTrustCrmCarrierBody(envelope)) {
      continue;
    }
    const persisted = await params.persistT3Inbound({
      conversationId,
      peerPubkey,
      envelope,
      ...(row.eventId?.trim() ? { eventId: row.eventId.trim() } : {}),
    });
    out.push(persisted);
  }
  return out;
};
