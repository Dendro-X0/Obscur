/**
 * Remaster Obscur-Nostr crypto port (NIP-04) · no PWA MessagingProvider.
 * Soft L3 invent false.
 */

import type { PrivateKeyHex } from "@dweb/crypto/private-key-hex";
import type { PublicKeyHex } from "@dweb/crypto/public-key-hex";
import { createNostrEvent } from "@obscur/nostr/create-nostr-event";
import { nip04Decrypt } from "@obscur/nostr/nip04-decrypt";
import { nip04Encrypt } from "@obscur/nostr/nip04-encrypt";
import type { ObscurNostrDmCryptoPort } from "@obscur/protocol-nostr";

export const remasterNostrDmCryptoPort: ObscurNostrDmCryptoPort = {
  encryptGiftWrap: async () => {
    throw new Error("NIP-17 gift-wrap not on remaster Obscur-Nostr face · use NIP-04");
  },
  encryptDM: async (plaintext, recipientPubkey, senderPrivateKeyHex) => (
    nip04Encrypt({
      plaintext,
      recipientPublicKeyHex: recipientPubkey as PublicKeyHex,
      senderPrivateKeyHex: senderPrivateKeyHex as PrivateKeyHex,
    })
  ),
  signEvent: async (unsigned, senderPrivateKeyHex) => {
    const signed = await createNostrEvent({
      privateKeyHex: senderPrivateKeyHex as PrivateKeyHex,
      kind: unsigned.kind,
      content: unsigned.content,
      tags: unsigned.tags,
      createdAtUnixSeconds: unsigned.created_at,
    });
    return {
      id: signed.id,
      pubkey: signed.pubkey,
      created_at: signed.created_at,
      kind: signed.kind,
      tags: signed.tags,
      content: signed.content,
      sig: signed.sig,
    };
  },
};

export const remasterNip04Decrypt = async (params: Readonly<{
  recipientPrivateKeyHex: string;
  senderPublicKeyHex: string;
  payload: string;
}>): Promise<string> => (
  nip04Decrypt({
    recipientPrivateKeyHex: params.recipientPrivateKeyHex as PrivateKeyHex,
    senderPublicKeyHex: params.senderPublicKeyHex as PublicKeyHex,
    payload: params.payload,
  })
);
