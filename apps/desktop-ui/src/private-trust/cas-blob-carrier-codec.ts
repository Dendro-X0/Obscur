/**
 * Cross-profile CAS blob frames (BroadcastChannel / Tauri event).
 * Chunked bytes · hash verify at assemble · ≠ DHT swarm Pass · ≠ Continuity invent.
 */

export const CAS_BLOB_CARRIER_PREFIX = "obscur-cas-v1:" as const;

export const CAS_BLOB_CHUNK_BYTE_LENGTH = 24_000;

export type CasBlobCarrierRequest = Readonly<{
  kind: "request";
  requestId: string;
  contentHash: string;
  fromPeerId: string;
}>;

export type CasBlobCarrierMiss = Readonly<{
  kind: "miss";
  requestId: string;
  contentHash: string;
}>;

export type CasBlobCarrierChunk = Readonly<{
  kind: "chunk";
  requestId: string;
  contentHash: string;
  index: number;
  total: number;
  bytesBase64: string;
  fileName?: string;
  mimeType?: string;
}>;

export type CasBlobCarrierPush = Readonly<{
  kind: "push";
  pushId: string;
  contentHash: string;
  fromPeerId: string;
  index: number;
  total: number;
  bytesBase64: string;
  fileName: string;
  mimeType: string;
}>;

export type CasBlobCarrierFrame =
  | CasBlobCarrierRequest
  | CasBlobCarrierMiss
  | CasBlobCarrierChunk
  | CasBlobCarrierPush;

const isRecord = (value: unknown): value is Record<string, unknown> => (
  typeof value === "object" && value !== null
);

export const isCasBlobCarrierPlaintext = (raw: string): boolean => (
  raw.trim().startsWith(CAS_BLOB_CARRIER_PREFIX)
);

export const encodeCasBlobCarrierFrame = (frame: CasBlobCarrierFrame): string => (
  `${CAS_BLOB_CARRIER_PREFIX}${JSON.stringify(frame)}`
);

export const decodeCasBlobCarrierFrame = (raw: string): CasBlobCarrierFrame | null => {
  const trimmed = raw.trim();
  if (!trimmed.startsWith(CAS_BLOB_CARRIER_PREFIX)) {
    return null;
  }
  try {
    const parsed: unknown = JSON.parse(trimmed.slice(CAS_BLOB_CARRIER_PREFIX.length));
    if (!isRecord(parsed) || typeof parsed.kind !== "string") {
      return null;
    }
    if (parsed.kind === "request") {
      const requestId = typeof parsed.requestId === "string" ? parsed.requestId.trim() : "";
      const contentHash = typeof parsed.contentHash === "string"
        ? parsed.contentHash.trim().toLowerCase()
        : "";
      const fromPeerId = typeof parsed.fromPeerId === "string" ? parsed.fromPeerId.trim() : "";
      if (!requestId || !contentHash || !fromPeerId) {
        return null;
      }
      return { kind: "request", requestId, contentHash, fromPeerId };
    }
    if (parsed.kind === "miss") {
      const requestId = typeof parsed.requestId === "string" ? parsed.requestId.trim() : "";
      const contentHash = typeof parsed.contentHash === "string"
        ? parsed.contentHash.trim().toLowerCase()
        : "";
      if (!requestId || !contentHash) {
        return null;
      }
      return { kind: "miss", requestId, contentHash };
    }
    if (parsed.kind === "chunk" || parsed.kind === "push") {
      const idKey = parsed.kind === "chunk" ? "requestId" : "pushId";
      const id = typeof parsed[idKey] === "string" ? String(parsed[idKey]).trim() : "";
      const contentHash = typeof parsed.contentHash === "string"
        ? parsed.contentHash.trim().toLowerCase()
        : "";
      const index = typeof parsed.index === "number" ? parsed.index : -1;
      const total = typeof parsed.total === "number" ? parsed.total : -1;
      const bytesBase64 = typeof parsed.bytesBase64 === "string" ? parsed.bytesBase64 : "";
      if (!id || !contentHash || index < 0 || total < 1 || index >= total || !bytesBase64) {
        return null;
      }
      if (parsed.kind === "chunk") {
        return {
          kind: "chunk",
          requestId: id,
          contentHash,
          index,
          total,
          bytesBase64,
          ...(typeof parsed.fileName === "string" ? { fileName: parsed.fileName } : {}),
          ...(typeof parsed.mimeType === "string" ? { mimeType: parsed.mimeType } : {}),
        };
      }
      const fromPeerId = typeof parsed.fromPeerId === "string" ? parsed.fromPeerId.trim() : "";
      const fileName = typeof parsed.fileName === "string" && parsed.fileName.trim()
        ? parsed.fileName.trim()
        : "attachment.bin";
      const mimeType = typeof parsed.mimeType === "string" && parsed.mimeType.trim()
        ? parsed.mimeType.trim()
        : "application/octet-stream";
      if (!fromPeerId) {
        return null;
      }
      return {
        kind: "push",
        pushId: id,
        contentHash,
        fromPeerId,
        index,
        total,
        bytesBase64,
        fileName,
        mimeType,
      };
    }
    return null;
  } catch {
    return null;
  }
};

export const bytesToBase64 = (bytes: Uint8Array): string => {
  let binary = "";
  const chunk = 0x2000;
  for (let i = 0; i < bytes.length; i += chunk) {
    const slice = bytes.subarray(i, Math.min(i + chunk, bytes.length));
    binary += String.fromCharCode.apply(null, Array.from(slice) as number[]);
  }
  return btoa(binary);
};

export const base64ToBytes = (base64: string): Uint8Array | null => {
  try {
    const binary = atob(base64);
    const out = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      out[i] = binary.charCodeAt(i);
    }
    return out;
  } catch {
    return null;
  }
};

export const chunkBytesForCarrier = (
  bytes: Uint8Array,
  chunkByteLength = CAS_BLOB_CHUNK_BYTE_LENGTH,
): ReadonlyArray<Uint8Array> => {
  if (bytes.byteLength === 0) {
    return [];
  }
  const size = Math.max(1, chunkByteLength);
  const parts: Uint8Array[] = [];
  for (let offset = 0; offset < bytes.byteLength; offset += size) {
    parts.push(bytes.subarray(offset, Math.min(offset + size, bytes.byteLength)));
  }
  return parts;
};

export const assembleChunkBytes = (
  parts: ReadonlyArray<Uint8Array | null | undefined>,
): Uint8Array | null => {
  if (parts.length === 0 || parts.some((part) => !part || part.byteLength === 0)) {
    return null;
  }
  const total = parts.reduce((sum, part) => sum + (part?.byteLength ?? 0), 0);
  const out = new Uint8Array(total);
  let offset = 0;
  for (const part of parts) {
    if (!part) {
      return null;
    }
    out.set(part, offset);
    offset += part.byteLength;
  }
  return out;
};
