/**
 * Network Add Peer Wave A — classify paste for unified Add field.
 * Wave B resolves OB2 / contact-card · Wave D resolves OB3 (unexpired).
 * L1 only · ≠ Soft L3 invent · ≠ directory Pass.
 */

import { decodeFriendCodeV3 } from "./qr-scan-wave-d";
import { resolveShareTokenToPubkey } from "./share-contact-wave-b";

export const NETWORK_ADD_PEER_WAVE_A_STAMP = "napwa" as const;

export type AddPeerInputKind =
  | "empty"
  | "sealed"
  | "lifecycle"
  | "hex"
  | "deferred"
  | "unknown";

export type AddPeerDeferredHint =
  | "ob2"
  | "ob3"
  | "card"
  | "vanity"
  | "other";

export type ClassifyAddPeerInputResult = Readonly<{
  kind: AddPeerInputKind;
  /** Normalized hex when kind === "hex". */
  peerPubkey?: string;
  /** Share-card display name when present · applied as local CRM label on add. */
  peerLabel?: string;
  /** Share-card avatar URL when present · device-local only. */
  peerAvatarUrl?: string;
  deferredHint?: AddPeerDeferredHint;
  pathChip: string;
}>;

const HEX64 = /^(?:0x)?([0-9a-fA-F]{64})$/;

const normalizeHex = (value: string): string => value.trim().toLowerCase().replace(/^0x/, "");

export const classifyAddPeerInput = (raw: string): ClassifyAddPeerInputResult => {
  const trimmed = raw.trim();
  if (!trimmed) {
    return { kind: "empty", pathChip: "empty" };
  }

  if (trimmed.startsWith("obscur.trust.invite.v1:")) {
    return { kind: "sealed", pathChip: "sealed" };
  }

  if (trimmed.startsWith("obscur.trust.lifecycle.v1:")) {
    return { kind: "lifecycle", pathChip: "lifecycle" };
  }

  const hexMatch = HEX64.exec(trimmed);
  if (hexMatch) {
    return {
      kind: "hex",
      peerPubkey: normalizeHex(hexMatch[1] ?? trimmed),
      pathChip: "hex",
    };
  }

  const resolved = resolveShareTokenToPubkey(trimmed);
  if (resolved.ok) {
    return {
      kind: "hex",
      peerPubkey: resolved.pubkey,
      pathChip: resolved.source,
      peerLabel: resolved.label,
      peerAvatarUrl: resolved.avatarUrl,
    };
  }

  const upper = trimmed.toUpperCase();
  if (upper.startsWith("OB3-")) {
    const ob3 = decodeFriendCodeV3(trimmed);
    if (ob3.ok) {
      return {
        kind: "hex",
        peerPubkey: ob3.pubkey,
        pathChip: "ob3",
      };
    }
    return { kind: "deferred", deferredHint: "ob3", pathChip: "ob3" };
  }
  if (upper.startsWith("OB2-")) {
    return { kind: "deferred", deferredHint: "ob2", pathChip: "ob2" };
  }
  if (
    trimmed.startsWith("obscur-card:")
    || trimmed.startsWith("obscur://contact")
  ) {
    return { kind: "deferred", deferredHint: "card", pathChip: "card" };
  }
  if (upper.startsWith("OBSCUR-")) {
    return { kind: "deferred", deferredHint: "vanity", pathChip: "vanity" };
  }
  if (trimmed.toLowerCase().startsWith("npub1")) {
    return { kind: "deferred", deferredHint: "other", pathChip: "npub" };
  }

  return { kind: "unknown", pathChip: "unknown" };
};

export const addPeerPathChipLabel = (result: ClassifyAddPeerInputResult): string => {
  switch (result.kind) {
    case "empty":
      return "Waiting for paste";
    case "sealed":
      return "Sealed invite";
    case "lifecycle":
      return "Lifecycle cancel";
    case "hex":
      if (result.pathChip === "ob2") return "OB2 code";
      if (result.pathChip === "ob3") return "OB3 pairing";
      if (result.pathChip === "card") return "Contact card";
      return "Hex key";
    case "deferred":
      if (result.deferredHint === "ob2") return "OB2 (invalid)";
      if (result.deferredHint === "ob3") return "OB3 (expired/invalid)";
      if (result.deferredHint === "card") return "Contact card (invalid)";
      if (result.deferredHint === "vanity") return "Vanity code (relay)";
      return "Recognized · needs resolver";
    default:
      return "Unrecognized";
  }
};

export const addPeerHonestyCopy = (result: ClassifyAddPeerInputResult): string | null => {
  if (result.kind === "deferred") {
    if (result.deferredHint === "vanity") {
      return "Short OBSCUR codes need discovery relays and can change. Prefer a sealed invite, OB2, contact card, or Scan QR.";
    }
    if (result.deferredHint === "ob3") {
      return "Pairing code expired or invalid. Ask for a fresh Share Me QR / OB3, or paste OB2 / contact card.";
    }
    if (result.deferredHint === "ob2" || result.deferredHint === "card") {
      return "Share token recognized but could not be decoded. Ask for a fresh Share Me link or OB2.";
    }
    return "This looks like a share token that needs a resolver. Prefer Scan QR, OB2, sealed invite, or hex.";
  }
  if (result.kind === "unknown") {
    return "Unrecognized paste. Use Scan QR, a sealed invite, OB2/OB3, contact card, or a 64-char hex key.";
  }
  return null;
};
