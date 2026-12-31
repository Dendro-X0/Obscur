/**
 * Compose CAS blob carriers (BroadcastChannel + Tauri event).
 * Dual-profile remaster needs host event bus — BC alone dies across partitions.
 * Soft L3 / Continuity / DHT Pass invent false.
 */

import type { CasBlobCarrierFrame } from "./cas-blob-carrier-codec";
import type { CasBlobCarrierPort } from "./cas-blob-carrier-port";

export type ComposedCasBlobCarrierPort = CasBlobCarrierPort & Readonly<{
  kind: "composed";
  backends: ReadonlyArray<"broadcast" | "tauri_event" | "other">;
}>;

export const composeCasBlobCarriers = (
  backends: ReadonlyArray<CasBlobCarrierPort | null | undefined>,
): ComposedCasBlobCarrierPort | null => {
  const active = backends.filter((port): port is CasBlobCarrierPort => Boolean(port));
  if (active.length === 0) {
    return null;
  }
  if (active.length === 1) {
    const only = active[0]!;
    return {
      kind: "composed",
      backends: [backendKind(only)],
      channelName: only.channelName,
      publish: (frame) => only.publish(frame),
      subscribe: (listener) => only.subscribe(listener),
      close: () => only.close(),
    };
  }

  const listeners = new Set<(frame: CasBlobCarrierFrame) => void>();
  const seen = new Set<string>();
  const unsubs = active.map((port) => port.subscribe((frame) => {
    const dedupeKey = frameDedupeKey(frame);
    if (seen.has(dedupeKey)) {
      return;
    }
    seen.add(dedupeKey);
    if (seen.size > 4_000) {
      seen.clear();
    }
    for (const listener of [...listeners]) {
      listener(frame);
    }
  }));

  return {
    kind: "composed",
    backends: active.map(backendKind),
    channelName: active.map((port) => port.channelName).join("+"),
    publish: (frame) => {
      for (const port of active) {
        try {
          port.publish(frame);
        } catch {
          // best-effort per backend
        }
      }
    },
    subscribe: (listener) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    close: () => {
      for (const unsub of unsubs) {
        unsub();
      }
      listeners.clear();
      seen.clear();
      for (const port of active) {
        port.close();
      }
    },
  };
};

const backendKind = (
  port: CasBlobCarrierPort,
): "broadcast" | "tauri_event" | "other" => {
  if (port.kind === "broadcast") {
    return "broadcast";
  }
  if (port.kind === "tauri_event") {
    return "tauri_event";
  }
  return "other";
};

const frameDedupeKey = (frame: CasBlobCarrierFrame): string => {
  if (frame.kind === "request") {
    return `req:${frame.requestId}`;
  }
  if (frame.kind === "miss") {
    return `miss:${frame.requestId}`;
  }
  if (frame.kind === "chunk") {
    return `chunk:${frame.requestId}:${frame.index}`;
  }
  return `push:${frame.pushId}:${frame.index}`;
};
