/**
 * L0 — wrap lab reaction bus with trusted DM carrier publish.
 * In-process Map dies across WebView partitions · carrier closes the gap.
 * ≠ Continuity / reaction sync Pass invent · Soft L3 invent false.
 */

import {
  isTrustedContactForDial,
  normalizePeerPubkey,
  type TrustEdgeState,
} from "../trust/ports";
import type { DmCarrierPort } from "../private-trust/broadcast-channel-dm-carrier";
import { encodeReactionWireV1 } from "../private-trust/reaction-wire-v1";
import type { ReactionSyncPorts, ReactionSyncPublishParams } from "./ports";

export type AttachTrustedPeerReactionCarrierParams = Readonly<{
  ports: ReactionSyncPorts;
  carrier: DmCarrierPort | null | undefined;
  selfPeerId?: string;
  resolveSelfPeerId?: () => string | null | undefined;
  resolvePeerTrustState: (
    peerId: string,
  ) => TrustEdgeState | null | undefined | Promise<TrustEdgeState | null | undefined>;
}>;

export type ReactionSyncPublishWithPeer = ReactionSyncPublishParams & Readonly<{
  /** Conversation peer pubkey — required for cross-window publish. */
  conversationId?: string;
}>;

export type ReactionSyncPortsWithCarrier = ReactionSyncPorts & Readonly<{
  publishReaction: (params: ReactionSyncPublishWithPeer) => Promise<void>;
}>;

export const attachTrustedPeerReactionCarrier = (
  params: AttachTrustedPeerReactionCarrierParams,
): ReactionSyncPortsWithCarrier => {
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
    publishReaction: async (publishParams) => {
      await ports.publishReaction(publishParams);
      const toPeerId = normalizePeerPubkey(publishParams.conversationId ?? "");
      const selfPeerId = resolveSelf();
      if (!toPeerId || !selfPeerId || toPeerId === selfPeerId) {
        return;
      }
      const trustState = await params.resolvePeerTrustState(toPeerId);
      if (!isTrustedContactForDial(trustState)) {
        return;
      }
      const clientMessageId = `react-${publishParams.messageId.trim()}-${publishParams.emoji}-${publishParams.active ? "on" : "off"}-${Date.now().toString(36)}`;
      try {
        carrier.publish({
          fromPeerId: selfPeerId,
          toPeerId,
          body: encodeReactionWireV1({
            messageId: publishParams.messageId,
            emoji: publishParams.emoji,
            active: publishParams.active,
          }),
          clientMessageId,
          sentAtUnixMs: Date.now(),
        });
      } catch {
        // best-effort · local bus already updated
      }
    },
  };
};
