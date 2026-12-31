/**
 * Attach local quarantine offer + cross-window CAS transport (BC/Tauri).
 * Eager push on send · request/chunk fetch · ≠ DHT / Continuity Pass invent.
 */

import type { QuarantinePorts } from "../quarantine";
import {
  assembleChunkBytes,
  base64ToBytes,
  bytesToBase64,
  chunkBytesForCarrier,
  type CasBlobCarrierFrame,
} from "./cas-blob-carrier-codec";
import type { CasBlobCarrierPort } from "./cas-blob-carrier-port";
import type { CasBlobOfferFn, CasBlobTransport } from "./cas-blob-ports";
import { offerFromQuarantine } from "./cas-blob-ports";
import { normalizePeerPubkey } from "../trust/ports";

/** Window event after eager CAS push lands in local quarantine · Soft L3 invent false. */
export const CAS_BLOB_INGESTED_EVENT = "obscur-cas-blob-ingested" as const;

export type CrossWindowCasBlobSession = Readonly<{
  transport: CasBlobTransport;
  /** Eager push bytes to peer profiles after local attach (chunked). */
  pushBlob: (params: Readonly<{
    contentHash: string;
    fileName: string;
    mimeType: string;
    bytes: Uint8Array;
  }>) => void;
  dispose: () => void;
}>;

export type AttachCrossWindowCasBlobParams = Readonly<{
  carrier: CasBlobCarrierPort | null | undefined;
  quarantine: QuarantinePorts;
  selfPeerId: string;
  resolveSelfPeerId?: () => string | null | undefined;
  /** Optional extra in-process offer (memory bus peer). */
  extraOffer?: CasBlobOfferFn;
  /** Ingest eager push into local quarantine (caller refreshes UI). */
  onPushIngested?: (params: Readonly<{
    contentHash: string;
    fileName: string;
    mimeType: string;
  }>) => void | Promise<void>;
  requestTimeoutMs?: number;
}>;

const mintId = (prefix: string): string => (
  `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`
);

export const attachCrossWindowCasBlob = (
  params: AttachCrossWindowCasBlobParams,
): CrossWindowCasBlobSession | null => {
  const carrier = params.carrier;
  if (!carrier) {
    return null;
  }

  const resolveSelf = (): string => {
    const fromResolver = params.resolveSelfPeerId?.();
    return normalizePeerPubkey(fromResolver ?? params.selfPeerId ?? "");
  };

  const localOffer = offerFromQuarantine(params.quarantine);
  const pending = new Map<string, {
    contentHash: string;
    parts: Array<Uint8Array | null>;
    total: number;
    resolve: (bytes: Uint8Array | null) => void;
    timer: ReturnType<typeof setTimeout>;
  }>();
  const pushAssemblers = new Map<string, {
    contentHash: string;
    fileName: string;
    mimeType: string;
    parts: Array<Uint8Array | null>;
    total: number;
  }>();
  const timeoutMs = params.requestTimeoutMs ?? 30_000;

  const serveBytes = async (
    contentHash: string,
  ): Promise<{ bytes: Uint8Array; fileName?: string; mimeType?: string } | null> => {
    const local = await localOffer(contentHash);
    if (local && local.byteLength > 0) {
      return { bytes: local };
    }
    if (params.extraOffer) {
      const extra = await params.extraOffer(contentHash);
      if (extra && extra.byteLength > 0) {
        return { bytes: extra };
      }
    }
    return null;
  };

  const publishChunks = (
    kind: "chunk" | "push",
    meta: Readonly<{
      id: string;
      contentHash: string;
      bytes: Uint8Array;
      fileName?: string;
      mimeType?: string;
      fromPeerId?: string;
    }>,
  ) => {
    const parts = chunkBytesForCarrier(meta.bytes);
    const total = Math.max(1, parts.length);
    if (parts.length === 0) {
      if (kind === "chunk") {
        carrier.publish({
          kind: "miss",
          requestId: meta.id,
          contentHash: meta.contentHash,
        });
      }
      return;
    }
    parts.forEach((part, index) => {
      if (kind === "chunk") {
        carrier.publish({
          kind: "chunk",
          requestId: meta.id,
          contentHash: meta.contentHash,
          index,
          total,
          bytesBase64: bytesToBase64(part),
          ...(meta.fileName ? { fileName: meta.fileName } : {}),
          ...(meta.mimeType ? { mimeType: meta.mimeType } : {}),
        });
        return;
      }
      carrier.publish({
        kind: "push",
        pushId: meta.id,
        contentHash: meta.contentHash,
        fromPeerId: meta.fromPeerId ?? resolveSelf(),
        index,
        total,
        bytesBase64: bytesToBase64(part),
        fileName: meta.fileName ?? "attachment.bin",
        mimeType: meta.mimeType ?? "application/octet-stream",
      });
    });
  };

  const unsub = carrier.subscribe((frame: CasBlobCarrierFrame) => {
    void (async () => {
      if (frame.kind === "request") {
        const self = resolveSelf();
        if (frame.fromPeerId && self && frame.fromPeerId === self) {
          return;
        }
        const served = await serveBytes(frame.contentHash);
        if (!served) {
          carrier.publish({
            kind: "miss",
            requestId: frame.requestId,
            contentHash: frame.contentHash,
          });
          return;
        }
        publishChunks("chunk", {
          id: frame.requestId,
          contentHash: frame.contentHash,
          bytes: served.bytes,
          fileName: served.fileName,
          mimeType: served.mimeType,
        });
        return;
      }

      if (frame.kind === "miss") {
        const waiter = pending.get(frame.requestId);
        if (!waiter) {
          return;
        }
        clearTimeout(waiter.timer);
        pending.delete(frame.requestId);
        waiter.resolve(null);
        return;
      }

      if (frame.kind === "chunk") {
        const waiter = pending.get(frame.requestId);
        if (!waiter || waiter.contentHash !== frame.contentHash) {
          return;
        }
        if (waiter.parts.length === 0) {
          waiter.parts = Array.from({ length: frame.total }, () => null);
          waiter.total = frame.total;
        }
        const bytes = base64ToBytes(frame.bytesBase64);
        if (!bytes) {
          return;
        }
        waiter.parts[frame.index] = bytes;
        if (waiter.parts.every((part) => part)) {
          const assembled = assembleChunkBytes(waiter.parts);
          clearTimeout(waiter.timer);
          pending.delete(frame.requestId);
          waiter.resolve(assembled);
        }
        return;
      }

      if (frame.kind === "push") {
        const self = resolveSelf();
        if (frame.fromPeerId && self && frame.fromPeerId === self) {
          return;
        }
        let assembler = pushAssemblers.get(frame.pushId);
        if (!assembler) {
          assembler = {
            contentHash: frame.contentHash,
            fileName: frame.fileName,
            mimeType: frame.mimeType,
            parts: Array.from({ length: frame.total }, () => null),
            total: frame.total,
          };
          pushAssemblers.set(frame.pushId, assembler);
        }
        const bytes = base64ToBytes(frame.bytesBase64);
        if (!bytes) {
          return;
        }
        assembler.parts[frame.index] = bytes;
        if (!assembler.parts.every((part) => part)) {
          return;
        }
        const assembled = assembleChunkBytes(assembler.parts);
        pushAssemblers.delete(frame.pushId);
        if (!assembled) {
          return;
        }
        if (await params.quarantine.hasItem(frame.contentHash)) {
          return;
        }
        const attached = await params.quarantine.attachBytes({
          fileName: assembler.fileName,
          mimeType: assembler.mimeType,
          bytes: assembled,
        });
        if (!attached.ok) {
          return;
        }
        const ingested = {
          contentHash: attached.item.id,
          fileName: attached.item.fileName,
          mimeType: attached.item.mimeType,
        };
        try {
          if (typeof window !== "undefined") {
            window.dispatchEvent(new CustomEvent(CAS_BLOB_INGESTED_EVENT, { detail: ingested }));
          }
        } catch {
          // best-effort UI cue
        }
        await params.onPushIngested?.(ingested);
      }
    })();
  });

  const transport: CasBlobTransport = {
    requestBlob: async (contentHash) => {
      const hash = contentHash.trim().toLowerCase();
      if (!hash) {
        return null;
      }
      // Prefer local / extra before cross-window round-trip.
      const local = await serveBytes(hash);
      if (local) {
        return local.bytes;
      }
      const requestId = mintId("cas-req");
      return new Promise<Uint8Array | null>((resolve) => {
        const timer = setTimeout(() => {
          pending.delete(requestId);
          resolve(null);
        }, timeoutMs);
        pending.set(requestId, {
          contentHash: hash,
          parts: [],
          total: 0,
          resolve,
          timer,
        });
        carrier.publish({
          kind: "request",
          requestId,
          contentHash: hash,
          fromPeerId: resolveSelf() || "unknown",
        });
      });
    },
  };

  return {
    transport,
    pushBlob: ({ contentHash, fileName, mimeType, bytes }) => {
      const hash = contentHash.trim().toLowerCase();
      if (!hash || bytes.byteLength === 0) {
        return;
      }
      publishChunks("push", {
        id: mintId("cas-push"),
        contentHash: hash,
        bytes,
        fileName,
        mimeType,
        fromPeerId: resolveSelf(),
      });
    },
    dispose: () => {
      unsub();
      for (const waiter of pending.values()) {
        clearTimeout(waiter.timer);
        waiter.resolve(null);
      }
      pending.clear();
      pushAssemblers.clear();
    },
  };
};
