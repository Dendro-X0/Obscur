/**
 * Remaster dual-profile Trust CRM over DM carrier.
 * Leave/remove lifecycle + invite/accept ride the same carrier as DMs
 * (BroadcastChannel + Tauri event) · chat bodies never invent contacts.
 * Soft L3 / delivered invent false · ≠ Pass invent.
 */

import {
  isTrustInvitePlaintext,
  type DeliverHomeEnvelope,
  type HomeEnvelopeAck,
} from "@obscur/private-trust-engine";
import type { TrustLifecycleBus } from "../trust/lab-trust-lifecycle-bus";
import { normalizePeerPubkey } from "../trust/ports";
import { isGroupInviteConsentPlaintext } from "../groups/group-invite-consent-sync";
import { isGroupThreadMsgPlaintext } from "../groups/group-thread-fanout-sync";
import { isTrustLifecyclePlaintext } from "../trust/trust-lifecycle-notify";
import { isTrustProfileAnnouncePlaintext } from "../trust/trust-profile-announce";
import type { DmCarrierPort } from "./broadcast-channel-dm-carrier";

export const isTrustCrmCarrierBody = (body: string): boolean => (
  isTrustLifecyclePlaintext(body)
  || isTrustInvitePlaintext(body)
  || isTrustProfileAnnouncePlaintext(body)
  || isGroupInviteConsentPlaintext(body)
  || isGroupThreadMsgPlaintext(body)
);

export type CreateDmCarrierDeliverHomeEnvelopeParams = Readonly<{
  carrier: DmCarrierPort;
  resolveFromPubkey: () => string | null | undefined;
}>;

/** Invite + lifecycle envelopes → carrier publish (accepted ≠ delivered). */
export const createDmCarrierDeliverHomeEnvelope = (
  params: CreateDmCarrierDeliverHomeEnvelopeParams,
): DeliverHomeEnvelope => {
  return async ({ conversationId, envelope, clientMessageId }): Promise<HomeEnvelopeAck> => {
    const fromPeerId = normalizePeerPubkey(params.resolveFromPubkey() ?? "");
    const toPeerId = normalizePeerPubkey(conversationId);
    const body = envelope.trim();
    const id = clientMessageId.trim()
      || `crm-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
    if (!fromPeerId || !toPeerId || !body || fromPeerId === toPeerId) {
      return { id, status: "failed" };
    }
    try {
      if (params.carrier.whenReady) {
        const ready = await params.carrier.whenReady(2_500);
        if (!ready) {
          return { id, status: "failed" };
        }
      }
      await Promise.resolve(params.carrier.publish({
        fromPeerId,
        toPeerId,
        body,
        clientMessageId: id,
        sentAtUnixMs: Date.now(),
      }));
      return { id, status: "accepted", sentAtUnixMs: Date.now() };
    } catch {
      return { id, status: "failed" };
    }
  };
};

export type CreateDmCarrierTrustLifecycleBusParams = Readonly<{
  carrier: DmCarrierPort;
  resolveFromPubkey: () => string | null | undefined;
}>;

/**
 * In-process TrustLifecycleBus adapter over remaster DM carrier.
 * Prefer deliverHomeEnvelope for product leave notify when both would publish —
 * use this bus alone for dual-profile soaks that share one carrier.
 */
export const createDmCarrierTrustLifecycleBus = (
  params: CreateDmCarrierTrustLifecycleBusParams,
): TrustLifecycleBus => {
  return {
    publish: async (toPubkey, plaintext) => {
      const fromPeerId = normalizePeerPubkey(params.resolveFromPubkey() ?? "");
      const toPeerId = normalizePeerPubkey(toPubkey);
      const body = plaintext.trim();
      if (!fromPeerId || !toPeerId || !body || fromPeerId === toPeerId) {
        return;
      }
      if (!isTrustLifecyclePlaintext(body)) {
        return;
      }
      await Promise.resolve(params.carrier.publish({
        fromPeerId,
        toPeerId,
        body,
        clientMessageId: `life-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
        sentAtUnixMs: Date.now(),
      }));
    },
    subscribe: (selfPubkey, handler) => {
      const self = normalizePeerPubkey(selfPubkey);
      if (!self) {
        return () => undefined;
      }
      return params.carrier.subscribe((message) => {
        if (normalizePeerPubkey(message.toPeerId) !== self) {
          return;
        }
        if (!isTrustLifecyclePlaintext(message.body)) {
          return;
        }
        void Promise.resolve(handler(message.body));
      });
    },
  };
};

export type SubscribeDmCarrierTrustCrmParams = Readonly<{
  carrier: DmCarrierPort;
  selfPeerId: string;
  ingestPlaintext: (plaintext: string) => void | Promise<unknown>;
}>;

/**
 * Ingest lifecycle demote + trust invite/accept from carrier.
 * No CRM invent from chat · opaque CRM prefixes only.
 */
export const subscribeDmCarrierTrustCrm = (
  params: SubscribeDmCarrierTrustCrmParams,
): (() => void) => {
  const selfPeerId = normalizePeerPubkey(params.selfPeerId);
  if (!selfPeerId) {
    return () => undefined;
  }
  return params.carrier.subscribe((message) => {
    if (normalizePeerPubkey(message.toPeerId) !== selfPeerId) {
      return;
    }
    if (!isTrustCrmCarrierBody(message.body)) {
      return;
    }
    void Promise.resolve(params.ingestPlaintext(message.body));
  });
};
