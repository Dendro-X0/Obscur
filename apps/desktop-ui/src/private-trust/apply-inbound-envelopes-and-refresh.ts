/**
 * K58 — persist inbound envelopes then refresh thread / list / unread.
 * ≠ live home pull Pass · ≠ Soft L3 invent · ≠ delivered invent.
 */

import {
  receiveInboundEnvelopes,
  type InboundEnvelopeInput,
  type InboundEnvelopePersisted,
  type PersistT3InboundFn,
} from "./receive-inbound-envelopes";

export const applyInboundEnvelopesAndRefresh = async (params: Readonly<{
  persistT3Inbound: PersistT3InboundFn;
  conversationId: string;
  peerPubkey: string;
  envelopes: ReadonlyArray<InboundEnvelopeInput>;
  refreshThread?: (conversationId: string) => Promise<void>;
  refreshConversations?: () => Promise<void>;
  refreshUnread?: () => Promise<void>;
}>): Promise<ReadonlyArray<InboundEnvelopePersisted>> => {
  const persisted = await receiveInboundEnvelopes({
    persistT3Inbound: params.persistT3Inbound,
    conversationId: params.conversationId,
    peerPubkey: params.peerPubkey,
    envelopes: params.envelopes,
  });
  const id = params.conversationId.trim();
  if (params.refreshThread && id) {
    await params.refreshThread(id);
  }
  if (params.refreshConversations) {
    await params.refreshConversations();
  }
  if (params.refreshUnread) {
    await params.refreshUnread();
  }
  return persisted;
};
