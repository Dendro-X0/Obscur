/**
 * G4 peer CAS — fetch content-hash blobs into local quarantine.
 * Hash must match quarantineItemId · ≠ Matrix mxc · no @/app/features.
 */

import type { QuarantineAttachResult, QuarantinePorts } from "../quarantine";
import type { PrivateTrustMessageAttachment } from "./ports";

export type CasBlobOfferFn = (contentHash: string) => Promise<Uint8Array | null>;

export type CasBlobTransport = Readonly<{
  requestBlob: (contentHash: string) => Promise<Uint8Array | null>;
}>;

export type FetchPeerCasBlobResult =
  | Readonly<{
    ok: true;
    alreadyLocal: boolean;
    itemId: string;
    verifiedHash: true;
  }>
  | Readonly<{
    ok: false;
    reason:
      | "transport_miss"
      | "hash_mismatch"
      | "attach_failed"
      | "invalid_attachment";
    detail?: string;
  }>;

const toArrayBuffer = (bytes: Uint8Array): ArrayBuffer => {
  const copy = new Uint8Array(bytes.byteLength);
  copy.set(bytes);
  return copy.buffer;
};

export const sha256HexOf = async (bytes: Uint8Array): Promise<string> => {
  const digest = await crypto.subtle.digest("SHA-256", toArrayBuffer(bytes));
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
};

export const offerFromQuarantine = (ports: QuarantinePorts): CasBlobOfferFn => (
  async (contentHash) => ports.readBytesById(contentHash)
);

export type MemoryCasBlobBus = Readonly<{
  registerOffer: (peerId: string, offer: CasBlobOfferFn) => void;
  createTransport: (excludePeerId?: string) => CasBlobTransport;
}>;

/** Lab dual-profile bus — first offer that returns bytes wins. */
export const createMemoryCasBlobBus = (): MemoryCasBlobBus => {
  const offers = new Map<string, CasBlobOfferFn>();
  return {
    registerOffer: (peerId, offer) => {
      offers.set(peerId.trim() || "default", offer);
    },
    createTransport: (excludePeerId) => ({
      requestBlob: async (contentHash) => {
        const hash = contentHash.trim().toLowerCase();
        if (!hash) {
          return null;
        }
        for (const [peerId, offer] of offers) {
          if (excludePeerId && peerId === excludePeerId) {
            continue;
          }
          const bytes = await offer(hash);
          if (bytes && bytes.byteLength > 0) {
            return bytes;
          }
        }
        return null;
      },
    }),
  };
};

export const fetchPeerCasBlobIntoQuarantine = async (params: Readonly<{
  quarantine: QuarantinePorts;
  transport: CasBlobTransport;
  attachment: PrivateTrustMessageAttachment;
}>): Promise<FetchPeerCasBlobResult> => {
  const expected = params.attachment.quarantineItemId.trim().toLowerCase();
  if (!expected || !/^[a-f0-9]{16,128}$/.test(expected)) {
    return { ok: false, reason: "invalid_attachment", detail: "bad content hash id" };
  }

  if (await params.quarantine.hasItem(expected)) {
    return {
      ok: true,
      alreadyLocal: true,
      itemId: expected,
      verifiedHash: true,
    };
  }

  const bytes = await params.transport.requestBlob(expected);
  if (!bytes || bytes.byteLength === 0) {
    return { ok: false, reason: "transport_miss" };
  }

  const digest = await sha256HexOf(bytes);
  if (digest !== expected) {
    return {
      ok: false,
      reason: "hash_mismatch",
      detail: `expected ${expected.slice(0, 12)}… got ${digest.slice(0, 12)}…`,
    };
  }

  const attached: QuarantineAttachResult = await params.quarantine.attachBytes({
    fileName: params.attachment.fileName,
    mimeType: params.attachment.mimeType,
    bytes,
  });
  if (!attached.ok) {
    return {
      ok: false,
      reason: "attach_failed",
      detail: attached.reason,
    };
  }
  if (attached.item.id !== expected) {
    return {
      ok: false,
      reason: "hash_mismatch",
      detail: "attach produced different id",
    };
  }

  return {
    ok: true,
    alreadyLocal: false,
    itemId: attached.item.id,
    verifiedHash: true,
  };
};
