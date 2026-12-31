/**
 * R6b — Continuity device pairing session (Ingredient 4).
 * Short-code offer/accept · inventory hashes only · ≠ live sync · ≠ Continuity Pass.
 */

export const CONTINUITY_PAIRING_OFFER_FORMAT = "obscur.continuity.pair.v1" as const;
export const CONTINUITY_PAIRING_VERSION = 1 as const;
export const CONTINUITY_PAIRING_TTL_MS = 10 * 60_000;

export type ContinuityPairingPhase =
  | "idle"
  | "offering"
  | "accepting"
  | "exchanging"
  | "complete"
  | "ended";

export type ContinuityPairingOffer = Readonly<{
  version: typeof CONTINUITY_PAIRING_VERSION;
  format: typeof CONTINUITY_PAIRING_OFFER_FORMAT;
  sessionId: string;
  transferCode: string;
  publicKeyHexHint: string;
  inventoryHashes: ReadonlyArray<string>;
  createdAtUnixMs: number;
  expiresAtUnixMs: number;
}>;

export type ContinuityPairingSession = Readonly<{
  sessionId: string;
  phase: ContinuityPairingPhase;
  transferCode: string;
  offerJson: string;
  publicKeyHexHint: string;
  inventoryHashes: ReadonlyArray<string>;
  peerPublicKeyHexHint?: string;
  createdAtUnixMs: number;
  expiresAtUnixMs: number;
}>;

export type ContinuityPairingCreateResult = Readonly<{
  ok: boolean;
  session?: ContinuityPairingSession;
  error?: string;
  reasonCode?: "missing_pubkey" | "pair_create_failed";
}>;

export type ContinuityPairingAcceptResult = Readonly<{
  ok: boolean;
  session?: ContinuityPairingSession;
  error?: string;
  reasonCode?: "invalid_offer" | "expired" | "wrong_code" | "pair_accept_failed";
}>;

const newId = (): string => {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID().replace(/-/g, "").slice(0, 16);
  }
  return `pair${Date.now().toString(16)}`;
};

const newCode = (): string => {
  const n = Math.floor(Math.random() * 1_000_000);
  return n.toString().padStart(6, "0");
};

const normalizeCode = (value: string): string => value.trim().replace(/\s+/g, "");

const isRecord = (value: unknown): value is Record<string, unknown> => (
  typeof value === "object" && value !== null
);

export const parseContinuityPairingOffer = (value: unknown): ContinuityPairingOffer | null => {
  let raw: unknown = value;
  if (typeof value === "string") {
    try {
      raw = JSON.parse(value);
    } catch {
      return null;
    }
  }
  if (!isRecord(raw)) {
    return null;
  }
  if (raw.version !== CONTINUITY_PAIRING_VERSION || raw.format !== CONTINUITY_PAIRING_OFFER_FORMAT) {
    return null;
  }
  if (
    typeof raw.sessionId !== "string"
    || typeof raw.transferCode !== "string"
    || typeof raw.publicKeyHexHint !== "string"
    || typeof raw.createdAtUnixMs !== "number"
    || typeof raw.expiresAtUnixMs !== "number"
  ) {
    return null;
  }
  const hashes = Array.isArray(raw.inventoryHashes)
    ? raw.inventoryHashes.filter((entry): entry is string => typeof entry === "string")
    : [];
  return {
    version: CONTINUITY_PAIRING_VERSION,
    format: CONTINUITY_PAIRING_OFFER_FORMAT,
    sessionId: raw.sessionId,
    transferCode: normalizeCode(raw.transferCode),
    publicKeyHexHint: raw.publicKeyHexHint.trim().toLowerCase(),
    inventoryHashes: hashes,
    createdAtUnixMs: raw.createdAtUnixMs,
    expiresAtUnixMs: raw.expiresAtUnixMs,
  };
};

export const createContinuityPairingOffer = (params: Readonly<{
  publicKeyHexHint: string;
  inventoryHashes?: ReadonlyArray<string>;
  nowUnixMs?: number;
  ttlMs?: number;
  transferCode?: string;
}>): ContinuityPairingCreateResult => {
  const publicKeyHexHint = params.publicKeyHexHint.trim().toLowerCase();
  if (!publicKeyHexHint) {
    return { ok: false, reasonCode: "missing_pubkey", error: "publicKeyHexHint required" };
  }
  const now = params.nowUnixMs ?? Date.now();
  const ttlMs = params.ttlMs ?? CONTINUITY_PAIRING_TTL_MS;
  const transferCode = normalizeCode(params.transferCode ?? newCode());
  const offer: ContinuityPairingOffer = {
    version: CONTINUITY_PAIRING_VERSION,
    format: CONTINUITY_PAIRING_OFFER_FORMAT,
    sessionId: newId(),
    transferCode,
    publicKeyHexHint,
    inventoryHashes: [...(params.inventoryHashes ?? [])],
    createdAtUnixMs: now,
    expiresAtUnixMs: now + ttlMs,
  };
  const offerJson = JSON.stringify(offer, null, 2);
  return {
    ok: true,
    session: {
      sessionId: offer.sessionId,
      phase: "offering",
      transferCode,
      offerJson,
      publicKeyHexHint,
      inventoryHashes: offer.inventoryHashes,
      createdAtUnixMs: offer.createdAtUnixMs,
      expiresAtUnixMs: offer.expiresAtUnixMs,
    },
  };
};

export const acceptContinuityPairingOffer = (params: Readonly<{
  offerJson: string;
  transferCode: string;
  localPublicKeyHexHint: string;
  nowUnixMs?: number;
}>): ContinuityPairingAcceptResult => {
  const offer = parseContinuityPairingOffer(params.offerJson);
  if (!offer) {
    return { ok: false, reasonCode: "invalid_offer", error: "Not a pairing offer" };
  }
  const now = params.nowUnixMs ?? Date.now();
  if (now > offer.expiresAtUnixMs) {
    return { ok: false, reasonCode: "expired", error: "Pairing offer expired" };
  }
  if (normalizeCode(params.transferCode) !== offer.transferCode) {
    return { ok: false, reasonCode: "wrong_code", error: "Pairing code mismatch" };
  }
  const local = params.localPublicKeyHexHint.trim().toLowerCase();
  return {
    ok: true,
    session: {
      sessionId: offer.sessionId,
      phase: "complete",
      transferCode: offer.transferCode,
      offerJson: typeof params.offerJson === "string"
        ? params.offerJson.trim()
        : JSON.stringify(offer, null, 2),
      publicKeyHexHint: offer.publicKeyHexHint,
      inventoryHashes: offer.inventoryHashes,
      peerPublicKeyHexHint: local || undefined,
      createdAtUnixMs: offer.createdAtUnixMs,
      expiresAtUnixMs: offer.expiresAtUnixMs,
    },
  };
};
