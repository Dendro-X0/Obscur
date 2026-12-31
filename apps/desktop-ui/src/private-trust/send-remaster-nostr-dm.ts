/**
 * Remaster Obscur-Nostr send helper (explicit face · ≠ silent private_dc fallback).
 * Soft L3 invent false · accepted ≠ delivered.
 */

import { readSessionSigningKey } from "../auth/session-signing-key";
import { resolveRemasterNostrRelayUrls } from "./remaster-nostr-relay-urls";
import {
  createRemasterNostrWire,
  type RemasterNostrWire,
} from "./remaster-nostr-wire";
import type { PrivateTrustSendFaceResult } from "@obscur/private-trust-engine";

export type SendRemasterNostrDmParams = Readonly<{
  profileId: string;
  conversationId: string;
  body: string;
  senderPubkey: string;
  wire?: RemasterNostrWire;
  resolvePrivateKeyHex?: () => string | null;
  resolveRelayUrls?: () => ReadonlyArray<string>;
}>;

export const sendRemasterNostrDm = async (
  params: SendRemasterNostrDmParams,
): Promise<PrivateTrustSendFaceResult & Readonly<{ plaintext?: string }>> => {
  const peer = params.conversationId.trim().toLowerCase();
  const self = params.senderPubkey.trim().toLowerCase();
  const plaintext = params.body.trim();
  if (!peer || !self || !plaintext) {
    return { ok: false, reasonCode: "send_failed", error: "Nostr send params required" };
  }
  const sk = (params.resolvePrivateKeyHex?.()
    ?? readSessionSigningKey(params.profileId)
    ?? "").trim().toLowerCase();
  if (!sk) {
    return {
      ok: false,
      reasonCode: "send_failed",
      error: "Unlock with passphrase to send on Obscur-Nostr (session key required)",
    };
  }
  const relayUrls = params.resolveRelayUrls?.()
    ?? resolveRemasterNostrRelayUrls(params.profileId);
  if (relayUrls.length === 0) {
    return {
      ok: false,
      reasonCode: "send_failed",
      error: "No relays configured · Settings → Obscur-Nostr",
    };
  }
  const wire = params.wire ?? createRemasterNostrWire();
  const published = await wire.publishDm({
    senderPubkey: self,
    senderPrivateKeyHex: sk,
    recipientPubkey: peer,
    body: plaintext,
    relayUrls,
  });
  if (!published.ok || !published.eventId) {
    return {
      ok: false,
      reasonCode: "send_failed",
      error: published.error ?? "Nostr publish failed",
    };
  }
  return {
    ok: true,
    messageId: published.eventId,
    deliveryStatus: "accepted",
    plaintext,
  };
};
