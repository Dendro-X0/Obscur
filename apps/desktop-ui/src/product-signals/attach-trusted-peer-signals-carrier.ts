/**
 * L0 — wrap lab peer-signals bus with trusted DM carrier publish.
 * In-process Map dies across WebView partitions · carrier closes the gap.
 * ≠ Continuity / typing sync Pass invent · Soft L3 invent false.
 */

import {
  isTrustedContactForDial,
  normalizePeerPubkey,
  type TrustEdgeState,
} from "../trust/ports";
import type { DmCarrierPort } from "../private-trust/broadcast-channel-dm-carrier";
import {
  encodePeerSignalsDeliveryWireV1,
  encodePeerSignalsPresenceWireV1,
  encodePeerSignalsTypingWireV1,
} from "../private-trust/peer-signals-wire-v1";
import type { PeerSignalsWirePorts } from "./lab-peer-signals-wire-ports";

export type AttachTrustedPeerSignalsCarrierParams = Readonly<{
  ports: PeerSignalsWirePorts;
  carrier: DmCarrierPort | null | undefined;
  selfPeerId?: string;
  resolveSelfPeerId?: () => string | null | undefined;
  resolvePeerTrustState: (
    peerId: string,
  ) => TrustEdgeState | null | undefined | Promise<TrustEdgeState | null | undefined>;
}>;

const publishTrustedSignal = async (params: Readonly<{
  carrier: DmCarrierPort;
  resolveSelf: () => string;
  resolvePeerTrustState: AttachTrustedPeerSignalsCarrierParams["resolvePeerTrustState"];
  toPeerId: string;
  body: string;
  idPrefix: string;
}>): Promise<"published" | "skipped"> => {
  const selfPeerId = params.resolveSelf();
  const toPeerId = normalizePeerPubkey(params.toPeerId);
  if (!selfPeerId || !toPeerId || toPeerId === selfPeerId) {
    return "skipped";
  }
  const trustState = await params.resolvePeerTrustState(toPeerId);
  if (!isTrustedContactForDial(trustState)) {
    return "skipped";
  }
  const clientMessageId = `${params.idPrefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  try {
    await Promise.resolve(params.carrier.publish({
      fromPeerId: selfPeerId,
      toPeerId,
      body: params.body,
      clientMessageId,
      sentAtUnixMs: Date.now(),
    }));
  } catch {
    return "skipped";
  }
  return "published";
};

/**
 * Wrap publishTyping / publishPresence / publishDeliveryReceipt:
 * local bus first, then carrier when dial-trusted.
 * Inbound apply must omit conversationId on delivery (and uses fromPeer as conversation key
 * in Home) so carrier is not re-entered.
 */
export const attachTrustedPeerSignalsCarrier = (
  params: AttachTrustedPeerSignalsCarrierParams,
): PeerSignalsWirePorts => {
  const { ports, carrier } = params;
  if (!carrier) {
    return ports;
  }

  const resolveSelf = (): string => {
    const fromResolver = params.resolveSelfPeerId?.();
    return normalizePeerPubkey(fromResolver ?? params.selfPeerId ?? "");
  };

  return {
    ...ports,
    publishTyping: async ({ conversationId, isTyping, fromPeerId, skipCarrier }) => {
      await ports.publishTyping({ conversationId, isTyping, fromPeerId });
      if (skipCarrier) {
        return;
      }
      await publishTrustedSignal({
        carrier,
        resolveSelf,
        resolvePeerTrustState: params.resolvePeerTrustState,
        toPeerId: conversationId,
        body: encodePeerSignalsTypingWireV1({ isTyping }),
        idPrefix: "sig-typing",
      });
    },
    publishPresence: async ({
      peerOrConversationId,
      lastSeenAtMs,
      fromPeerId,
      skipCarrier,
    }) => {
      await ports.publishPresence({ peerOrConversationId, lastSeenAtMs, fromPeerId });
      if (skipCarrier) {
        return;
      }
      await publishTrustedSignal({
        carrier,
        resolveSelf,
        resolvePeerTrustState: params.resolvePeerTrustState,
        toPeerId: peerOrConversationId,
        body: encodePeerSignalsPresenceWireV1({ lastSeenAtMs }),
        idPrefix: "sig-presence",
      });
    },
    publishDeliveryReceipt: async ({
      messageEventId,
      fromPeerId,
      conversationId,
      skipCarrier,
    }) => {
      await ports.publishDeliveryReceipt({ messageEventId, fromPeerId });
      if (skipCarrier) {
        return;
      }
      const toPeerId = normalizePeerPubkey(conversationId ?? "");
      if (!toPeerId) {
        return;
      }
      await publishTrustedSignal({
        carrier,
        resolveSelf,
        resolvePeerTrustState: params.resolvePeerTrustState,
        toPeerId,
        body: encodePeerSignalsDeliveryWireV1({ messageEventId }),
        idPrefix: "sig-delivery",
      });
    },
  };
};
