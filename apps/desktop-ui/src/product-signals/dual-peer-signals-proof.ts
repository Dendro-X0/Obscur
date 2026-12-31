/**
 * TPS1c — dual-peer typing / presence / delivery matching proof (lab peer-bus).
 * Pass stamp via TYPING_PRESENCE_DELIVERY_SYNC_CLAIMABLE.
 */

import { TYPING_PRESENCE_DELIVERY_SYNC_CLAIMABLE } from "../tpd-sync-pass";
import {
  createLabPeerSignalsWirePorts,
  resetLabPeerSignalsWireBus,
} from "./lab-peer-signals-wire-ports";

export const TPS1C_DUAL_PEER_PROOF_KIND = "lab_dual_peer_bus" as const;

export type Tps1cDualPeerProofResult = Readonly<{
  ok: true;
  kind: typeof TPS1C_DUAL_PEER_PROOF_KIND;
  conversationId: string;
  peerA: string;
  peerB: string;
  typingMatched: true;
  presenceMatched: true;
  deliveryMatched: true;
  dualPeerProofReady: true;
  typingPresenceDeliverySyncClaimable: typeof TYPING_PRESENCE_DELIVERY_SYNC_CLAIMABLE;
  detail: string;
}>;

/**
 * Deterministic dual-peer proof: A publishes · B hydrates for typing, presence, delivery.
 */
export const runTps1cDualPeerSignalsProof = async (): Promise<Tps1cDualPeerProofResult> => {
  resetLabPeerSignalsWireBus();
  const ports = createLabPeerSignalsWirePorts();
  const conversationId = "tps1c-proof-conv-1";
  const peerA = "peer-a";
  const peerB = "peer-b";
  const messageEventId = "tps1c-proof-evt-1";
  const seenAt = 1_703_000_000_000;

  await ports.publishTyping({
    conversationId,
    isTyping: true,
    fromPeerId: peerA,
  });
  const typing = await ports.hydratePeerTyping({
    conversationId,
    excludePeerId: peerB,
  });
  if (!typing) {
    throw new Error("TPS1c dual-peer proof failed · typing hydrate");
  }

  await ports.publishPresence({
    peerOrConversationId: conversationId,
    lastSeenAtMs: seenAt,
    fromPeerId: peerA,
  });
  const presence = await ports.hydratePeerPresence({
    peerOrConversationId: conversationId,
    excludePeerId: peerB,
  });
  if (presence !== seenAt) {
    throw new Error(`TPS1c dual-peer proof failed · presence ${presence}`);
  }

  await ports.publishDeliveryReceipt({
    messageEventId,
    fromPeerId: peerA,
  });
  const delivery = await ports.hydratePeerDelivery({ messageEventId });
  if (!delivery) {
    throw new Error("TPS1c dual-peer proof failed · delivery hydrate");
  }

  return {
    ok: true,
    kind: TPS1C_DUAL_PEER_PROOF_KIND,
    conversationId,
    peerA,
    peerB,
    typingMatched: true,
    presenceMatched: true,
    deliveryMatched: true,
    dualPeerProofReady: true,
    typingPresenceDeliverySyncClaimable: TYPING_PRESENCE_DELIVERY_SYNC_CLAIMABLE,
    detail: TYPING_PRESENCE_DELIVERY_SYNC_CLAIMABLE
      ? "TPS1c dual-peer lab proof green · typing+presence+delivery matched · sync Pass stamped"
      : "TPS1c dual-peer lab proof green · typing+presence+delivery matched · Pass stamp unpaid · claimable false",
  };
};
