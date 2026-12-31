/**
 * R5d — DeliverVoiceSignalFn via host T3 + home envelope.
 * Home ACK accepted ≠ delivered · ≠ stranger hitch Pass.
 */

import type { HostEnginePort } from "@obscur/engine-contracts";
import {
  sendPrivateTrustT3ViaHost,
  type DeliverHomeEnvelope,
  type SendPrivateTrustT3ViaHostResult,
} from "@obscur/private-trust-engine";
import type { DeliverVoiceSignalFn } from "./deliver-voice-signaling";

export type HostT3VoiceSendFn = (params: Readonly<{
  host: HostEnginePort;
  profileId: string;
  windowLabel?: string;
  conversationId: string;
  peerPubkey: string;
  plaintext: string;
  deliverHomeEnvelope: DeliverHomeEnvelope;
}>) => Promise<SendPrivateTrustT3ViaHostResult>;

export type CreateHostT3VoiceDeliverParams = Readonly<{
  host: HostEnginePort;
  profileId: string;
  windowLabel?: string;
  deliverHomeEnvelope: DeliverHomeEnvelope;
  /** Test inject — defaults to sendPrivateTrustT3ViaHost. */
  sendViaHost?: HostT3VoiceSendFn;
}>;

export const createHostT3VoiceDeliver = (
  params: CreateHostT3VoiceDeliverParams,
): DeliverVoiceSignalFn => {
  const send = params.sendViaHost ?? sendPrivateTrustT3ViaHost;
  return async ({ peerId, plaintext }) => {
    const peer = peerId.trim();
    if (!peer) {
      throw new Error("voice_signal_peer_required");
    }
    const sent = await send({
      host: params.host,
      profileId: params.profileId,
      windowLabel: params.windowLabel,
      conversationId: peer,
      peerPubkey: peer,
      plaintext,
      deliverHomeEnvelope: params.deliverHomeEnvelope,
    });
    if (sent.deliveryStatus === "failed") {
      throw new Error("voice_signal_home_delivery_failed");
    }
  };
};
