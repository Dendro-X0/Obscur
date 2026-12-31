/**
 * Remaster same-origin DM carrier codec.
 * Trusted-peer delivery only · ≠ Nostr auto-contact · Soft L3 invent false.
 */

export const DM_CARRIER_PREFIX = "obscur.dm.carrier.v1:" as const;
export const DM_CARRIER_VERSION = 1 as const;

export type DmCarrierMessage = Readonly<{
  fromPeerId: string;
  toPeerId: string;
  body: string;
  clientMessageId: string;
  sentAtUnixMs: number;
}>;

const normalizePeer = (value: string): string => value.trim().toLowerCase();

export const isDmCarrierPlaintext = (plaintext: string): boolean => (
  plaintext.trim().startsWith(DM_CARRIER_PREFIX)
);

export const encodeDmCarrierMessage = (message: DmCarrierMessage): string => {
  const fromPeerId = normalizePeer(message.fromPeerId);
  const toPeerId = normalizePeer(message.toPeerId);
  const body = message.body.trim();
  const clientMessageId = message.clientMessageId.trim();
  if (!fromPeerId || !toPeerId || fromPeerId === toPeerId) {
    throw new Error("dm_carrier_peers_required");
  }
  if (!body) {
    throw new Error("dm_carrier_body_required");
  }
  if (!clientMessageId) {
    throw new Error("dm_carrier_client_message_id_required");
  }
  return `${DM_CARRIER_PREFIX}${JSON.stringify({
    v: DM_CARRIER_VERSION,
    fromPeerId,
    toPeerId,
    body,
    clientMessageId,
    sentAtUnixMs: Number.isFinite(message.sentAtUnixMs) ? message.sentAtUnixMs : Date.now(),
  })}`;
};

export const decodeDmCarrierMessage = (plaintext: string): DmCarrierMessage | null => {
  const raw = plaintext.trim();
  if (!raw.startsWith(DM_CARRIER_PREFIX)) {
    return null;
  }
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw.slice(DM_CARRIER_PREFIX.length));
  } catch {
    return null;
  }
  if (!parsed || typeof parsed !== "object") {
    return null;
  }
  const row = parsed as Record<string, unknown>;
  if (row.v !== DM_CARRIER_VERSION) {
    return null;
  }
  const fromPeerId = typeof row.fromPeerId === "string" ? normalizePeer(row.fromPeerId) : "";
  const toPeerId = typeof row.toPeerId === "string" ? normalizePeer(row.toPeerId) : "";
  const body = typeof row.body === "string" ? row.body.trim() : "";
  const clientMessageId = typeof row.clientMessageId === "string"
    ? row.clientMessageId.trim()
    : "";
  const sentAtUnixMs = typeof row.sentAtUnixMs === "number" && Number.isFinite(row.sentAtUnixMs)
    ? row.sentAtUnixMs
    : Date.now();
  if (!fromPeerId || !toPeerId || fromPeerId === toPeerId || !body || !clientMessageId) {
    return null;
  }
  return { fromPeerId, toPeerId, body, clientMessageId, sentAtUnixMs };
};
