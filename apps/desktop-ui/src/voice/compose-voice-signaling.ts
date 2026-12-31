/**
 * Compose multiple VoiceSignalingPort backends (host T3 + BC + Tauri event).
 * Dual-profile same-origin hitch needs BC; cross-partition needs Tauri event ·
 * ≠ invent stranger hitch Pass · ≠ Soft L3 · ≠ SFU · ≠ AV Pass invent.
 */

import type { VoiceSignalMessage, VoiceSignalingPort } from "./signaling";

export type VoiceSignalingBackendKind = "host" | "broadcast" | "tauri_event" | "other";

export type ComposedVoiceSignalingPort = VoiceSignalingPort & Readonly<{
  kind: "composed";
  backends: ReadonlyArray<VoiceSignalingBackendKind>;
  /** Fan ingest into all backends that support ingestPlaintext. */
  ingestPlaintext?: (plaintext: string) => VoiceSignalMessage | null;
  close?: () => void;
}>;

type SignalingBackend = VoiceSignalingPort & Readonly<{
  kind?: string;
  ingestPlaintext?: (plaintext: string) => VoiceSignalMessage | null;
  close?: () => void;
}>;

export const composeVoiceSignalingPorts = (
  backends: ReadonlyArray<SignalingBackend | null | undefined>,
): ComposedVoiceSignalingPort | null => {
  const active = backends.filter((port): port is SignalingBackend => Boolean(port));
  if (active.length === 0) {
    return null;
  }
  if (active.length === 1) {
    const only = active[0];
    return {
      kind: "composed",
      backends: [backendKind(only)],
      publish: (message) => only.publish(message),
      subscribe: (listener) => only.subscribe(listener),
      ingestPlaintext: typeof only.ingestPlaintext === "function"
        ? (plaintext) => only.ingestPlaintext?.(plaintext) ?? null
        : undefined,
      close: typeof only.close === "function" ? () => only.close?.() : undefined,
    };
  }

  const listeners = new Set<(message: VoiceSignalMessage) => void>();
  const unsubs = active.map((port) => port.subscribe((message) => {
    for (const listener of [...listeners]) {
      listener(message);
    }
  }));

  return {
    kind: "composed",
    backends: active.map(backendKind),
    publish: (message) => {
      for (const port of active) {
        try {
          port.publish(message);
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
    ingestPlaintext: (plaintext) => {
      let last: VoiceSignalMessage | null = null;
      for (const port of active) {
        if (typeof port.ingestPlaintext !== "function") {
          continue;
        }
        const decoded = port.ingestPlaintext(plaintext);
        if (decoded) {
          last = decoded;
        }
      }
      return last;
    },
    close: () => {
      for (const unsub of unsubs) {
        unsub();
      }
      listeners.clear();
      for (const port of active) {
        port.close?.();
      }
    },
  };
};

const backendKind = (port: SignalingBackend): VoiceSignalingBackendKind => {
  if (port.kind === "broadcast") {
    return "broadcast";
  }
  if (port.kind === "tauri_event") {
    return "tauri_event";
  }
  if (port.kind === "host" || typeof port.ingestPlaintext === "function") {
    return "host";
  }
  return "other";
};
