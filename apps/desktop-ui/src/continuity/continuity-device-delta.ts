/**
 * F2a / Cut 16 — Continuity linked-device delta residue (local).
 * Opaque offer/accept · liveDeltaSyncClaimable always false · ≠ Continuity Pass · ≠ CRM invent.
 */

export const CONTINUITY_DEVICE_DELTA_FORMAT = "obscur.continuity_device_delta.v1" as const;
export const CONTINUITY_DEVICE_DELTA_TTL_MS = 24 * 60 * 60 * 1000;
export const CONTINUITY_DEVICE_DELTA_STORAGE_PREFIX = "obscur.continuity.device_deltas.v1";

export type ContinuityDeviceDeltaOffer = Readonly<{
  version: 1;
  format: typeof CONTINUITY_DEVICE_DELTA_FORMAT;
  deltaId: string;
  transferCode: string;
  targetDeviceId: string;
  sourceDeviceIdHint?: string;
  /** Opaque inventory-hash residue — not settings merge / CRM invent. */
  opaqueInventoryJson: string;
  honestyNote: "opaque_device_delta";
  liveDeltaSyncClaimable: false;
  createdAtUnixMs: number;
  expiresAtUnixMs: number;
}>;

export type ContinuityDeviceDeltaRecord = Readonly<{
  deltaId: string;
  direction: "outgoing" | "incoming";
  targetDeviceId: string;
  sourceDeviceIdHint?: string;
  opaqueInventoryJson: string;
  honestyNote: "opaque_device_delta";
  liveDeltaSyncClaimable: false;
  createdAtUnixMs: number;
  acceptedAtUnixMs?: number;
  status: "offered" | "accepted" | "expired";
}>;

const isRecord = (value: unknown): value is Record<string, unknown> => (
  typeof value === "object" && value !== null
);

const normalizeId = (value: string): string => value.trim();

const normalizeTransferCode = (value: string): string => value.trim().replace(/\s+/g, "");

export const generateContinuityDeviceDeltaCode = (
  random: () => number = Math.random,
): string => {
  const n = Math.floor(random() * 1_000_000);
  return String(n).padStart(6, "0");
};

export const generateContinuityDeviceDeltaId = (
  randomUuid: () => string = () => crypto.randomUUID(),
): string => randomUuid();

export const buildOpaqueDeviceDeltaInventoryJson = (params?: Readonly<{
  inventoryHashes?: ReadonlyArray<string>;
  note?: string;
}>): string => (
  JSON.stringify({
    honestyNote: "opaque_device_delta",
    liveDeltaSyncClaimable: false,
    inventoryHashes: params?.inventoryHashes ? [...params.inventoryHashes] : [],
    note: params?.note
      ?? "Device delta residue — ≠ live multi-device sync Pass · ≠ Continuity Pass",
  })
);

export const createContinuityDeviceDeltaOffer = (params: Readonly<{
  targetDeviceId: string;
  sourceDeviceIdHint?: string;
  opaqueInventoryJson?: string;
  inventoryHashes?: ReadonlyArray<string>;
  transferCode?: string;
  deltaId?: string;
  nowUnixMs?: number;
  ttlMs?: number;
}>): ContinuityDeviceDeltaOffer => {
  const targetDeviceId = normalizeId(params.targetDeviceId);
  if (!targetDeviceId) {
    throw new Error("Target linked device id required for device delta");
  }
  const createdAtUnixMs = params.nowUnixMs ?? Date.now();
  const ttlMs = params.ttlMs ?? CONTINUITY_DEVICE_DELTA_TTL_MS;
  return {
    version: 1,
    format: CONTINUITY_DEVICE_DELTA_FORMAT,
    deltaId: params.deltaId ?? generateContinuityDeviceDeltaId(),
    transferCode: normalizeTransferCode(
      params.transferCode ?? generateContinuityDeviceDeltaCode(),
    ),
    targetDeviceId,
    sourceDeviceIdHint: params.sourceDeviceIdHint
      ? normalizeId(params.sourceDeviceIdHint)
      : undefined,
    opaqueInventoryJson: params.opaqueInventoryJson?.trim()
      || buildOpaqueDeviceDeltaInventoryJson({ inventoryHashes: params.inventoryHashes }),
    honestyNote: "opaque_device_delta",
    liveDeltaSyncClaimable: false,
    createdAtUnixMs,
    expiresAtUnixMs: createdAtUnixMs + ttlMs,
  };
};

export const parseContinuityDeviceDeltaOffer = (
  value: unknown,
): ContinuityDeviceDeltaOffer | null => {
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
  if (raw.version !== 1 || raw.format !== CONTINUITY_DEVICE_DELTA_FORMAT) {
    return null;
  }
  if (
    typeof raw.deltaId !== "string"
    || typeof raw.transferCode !== "string"
    || typeof raw.targetDeviceId !== "string"
    || typeof raw.opaqueInventoryJson !== "string"
    || typeof raw.createdAtUnixMs !== "number"
    || typeof raw.expiresAtUnixMs !== "number"
    || raw.honestyNote !== "opaque_device_delta"
    || raw.liveDeltaSyncClaimable !== false
  ) {
    return null;
  }
  return {
    version: 1,
    format: CONTINUITY_DEVICE_DELTA_FORMAT,
    deltaId: raw.deltaId,
    transferCode: normalizeTransferCode(raw.transferCode),
    targetDeviceId: normalizeId(raw.targetDeviceId),
    sourceDeviceIdHint: typeof raw.sourceDeviceIdHint === "string"
      ? normalizeId(raw.sourceDeviceIdHint)
      : undefined,
    opaqueInventoryJson: raw.opaqueInventoryJson,
    honestyNote: "opaque_device_delta",
    liveDeltaSyncClaimable: false,
    createdAtUnixMs: raw.createdAtUnixMs,
    expiresAtUnixMs: raw.expiresAtUnixMs,
  };
};

export const serializeContinuityDeviceDeltaOffer = (
  offer: ContinuityDeviceDeltaOffer,
): string => JSON.stringify(offer);

export const getContinuityDeviceDeltasStorageKey = (profileId: string): string => (
  `${CONTINUITY_DEVICE_DELTA_STORAGE_PREFIX}::${profileId.trim() || "default"}`
);

const parseRecords = (value: unknown): ContinuityDeviceDeltaRecord[] => {
  if (!Array.isArray(value)) {
    return [];
  }
  const out: ContinuityDeviceDeltaRecord[] = [];
  for (const row of value) {
    if (!isRecord(row)) {
      continue;
    }
    if (
      typeof row.deltaId !== "string"
      || (row.direction !== "outgoing" && row.direction !== "incoming")
      || typeof row.targetDeviceId !== "string"
      || typeof row.opaqueInventoryJson !== "string"
      || typeof row.createdAtUnixMs !== "number"
      || row.honestyNote !== "opaque_device_delta"
      || row.liveDeltaSyncClaimable !== false
      || (row.status !== "offered" && row.status !== "accepted" && row.status !== "expired")
    ) {
      continue;
    }
    out.push({
      deltaId: row.deltaId,
      direction: row.direction,
      targetDeviceId: row.targetDeviceId,
      sourceDeviceIdHint: typeof row.sourceDeviceIdHint === "string"
        ? row.sourceDeviceIdHint
        : undefined,
      opaqueInventoryJson: row.opaqueInventoryJson,
      honestyNote: "opaque_device_delta",
      liveDeltaSyncClaimable: false,
      createdAtUnixMs: row.createdAtUnixMs,
      acceptedAtUnixMs: typeof row.acceptedAtUnixMs === "number" ? row.acceptedAtUnixMs : undefined,
      status: row.status,
    });
  }
  return out;
};

export const readContinuityDeviceDeltaRecords = (
  profileId: string,
): ReadonlyArray<ContinuityDeviceDeltaRecord> => {
  if (typeof window === "undefined" || !window.localStorage) {
    return [];
  }
  try {
    const raw = window.localStorage.getItem(getContinuityDeviceDeltasStorageKey(profileId));
    if (!raw) {
      return [];
    }
    return parseRecords(JSON.parse(raw));
  } catch {
    return [];
  }
};

export const writeContinuityDeviceDeltaRecords = (
  profileId: string,
  records: ReadonlyArray<ContinuityDeviceDeltaRecord>,
): void => {
  if (typeof window === "undefined" || !window.localStorage) {
    return;
  }
  try {
    window.localStorage.setItem(
      getContinuityDeviceDeltasStorageKey(profileId),
      JSON.stringify(records),
    );
  } catch {
    // Best-effort local residue only.
  }
};

export const recordOutgoingContinuityDeviceDelta = (params: Readonly<{
  profileId: string;
  offer: ContinuityDeviceDeltaOffer;
}>): ContinuityDeviceDeltaRecord => {
  const next: ContinuityDeviceDeltaRecord = {
    deltaId: params.offer.deltaId,
    direction: "outgoing",
    targetDeviceId: params.offer.targetDeviceId,
    sourceDeviceIdHint: params.offer.sourceDeviceIdHint,
    opaqueInventoryJson: params.offer.opaqueInventoryJson,
    honestyNote: "opaque_device_delta",
    liveDeltaSyncClaimable: false,
    createdAtUnixMs: params.offer.createdAtUnixMs,
    status: "offered",
  };
  const existing = readContinuityDeviceDeltaRecords(params.profileId)
    .filter((row) => row.deltaId !== next.deltaId);
  writeContinuityDeviceDeltaRecords(params.profileId, [next, ...existing]);
  return next;
};

export const acceptContinuityDeviceDeltaOffer = (params: Readonly<{
  profileId: string;
  offerJson: string;
  transferCode: string;
  nowUnixMs?: number;
}>): Readonly<{
  ok: boolean;
  record?: ContinuityDeviceDeltaRecord;
  error?: string;
  reasonCode?: "invalid_offer" | "expired" | "wrong_code";
}> => {
  const offer = parseContinuityDeviceDeltaOffer(params.offerJson);
  if (!offer) {
    return { ok: false, reasonCode: "invalid_offer", error: "Invalid device delta offer" };
  }
  const now = params.nowUnixMs ?? Date.now();
  if (now > offer.expiresAtUnixMs) {
    return { ok: false, reasonCode: "expired", error: "Device delta offer expired" };
  }
  if (normalizeTransferCode(params.transferCode) !== offer.transferCode) {
    return { ok: false, reasonCode: "wrong_code", error: "Wrong device delta transfer code" };
  }
  const record: ContinuityDeviceDeltaRecord = {
    deltaId: offer.deltaId,
    direction: "incoming",
    targetDeviceId: offer.targetDeviceId,
    sourceDeviceIdHint: offer.sourceDeviceIdHint,
    opaqueInventoryJson: offer.opaqueInventoryJson,
    honestyNote: "opaque_device_delta",
    liveDeltaSyncClaimable: false,
    createdAtUnixMs: offer.createdAtUnixMs,
    acceptedAtUnixMs: now,
    status: "accepted",
  };
  const existing = readContinuityDeviceDeltaRecords(params.profileId)
    .filter((row) => row.deltaId !== record.deltaId);
  writeContinuityDeviceDeltaRecords(params.profileId, [record, ...existing]);
  return { ok: true, record };
};
