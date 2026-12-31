/**
 * Compose DM carriers (BroadcastChannel + Tauri event).
 * Dual-profile remaster needs host event bus — BC alone dies across partitions.
 * Soft L3 invent false · ≠ delivered invent.
 */

import type { DmCarrierMessage } from "./dm-carrier-codec";
import type { DmCarrierPort } from "./broadcast-channel-dm-carrier";

export type ComposedDmCarrierPort = DmCarrierPort & Readonly<{
  kind: "composed";
  backends: ReadonlyArray<"broadcast" | "tauri_event" | "other">;
}>;

export const composeDmCarriers = (
  backends: ReadonlyArray<DmCarrierPort | null | undefined>,
): ComposedDmCarrierPort | null => {
  const active = backends.filter((port): port is DmCarrierPort => Boolean(port));
  if (active.length === 0) {
    return null;
  }
  if (active.length === 1) {
    const only = active[0]!;
    return {
      kind: "composed",
      backends: [backendKind(only)],
      channelName: only.channelName,
      publish: (message) => only.publish(message),
      whenReady: only.whenReady
        ? (timeoutMs) => only.whenReady!(timeoutMs)
        : async () => true,
      subscribe: (listener) => only.subscribe(listener),
      close: () => only.close(),
    };
  }

  const listeners = new Set<(message: DmCarrierMessage) => void>();
  const seen = new Set<string>();
  const unsubs = active.map((port) => port.subscribe((message) => {
    const dedupeKey = `${message.clientMessageId}:${message.fromPeerId}:${message.toPeerId}`;
    if (seen.has(dedupeKey)) {
      return;
    }
    seen.add(dedupeKey);
    // Bound memory for long soaks
    if (seen.size > 2_000) {
      seen.clear();
    }
    for (const listener of [...listeners]) {
      listener(message);
    }
  }));

  const tauriPorts = active.filter((port) => port.kind === "tauri_event");

  return {
    kind: "composed",
    backends: active.map(backendKind),
    channelName: active.map((port) => port.channelName).join("+"),
    publish: async (message) => {
      const results = await Promise.allSettled(
        active.map((port) => Promise.resolve(port.publish(message))),
      );
      // Cross-partition CRM/DM: BroadcastChannel can fulfill locally while the peer
      // WebView never hears it. When a Tauri bus is composed in, require it to publish.
      if (tauriPorts.length > 0) {
        const tauriOk = active.some((port, index) => (
          port.kind === "tauri_event"
          && results[index]?.status === "fulfilled"
        ));
        if (!tauriOk) {
          const first = results.find((row, index) => (
            active[index]?.kind === "tauri_event" && row.status === "rejected"
          )) as PromiseRejectedResult | undefined;
          throw first?.reason instanceof Error
            ? first.reason
            : new Error("dm_carrier_tauri_publish_required");
        }
        return;
      }
      const anyOk = results.some((row) => row.status === "fulfilled");
      if (!anyOk) {
        const first = results.find((row) => row.status === "rejected") as PromiseRejectedResult | undefined;
        throw first?.reason instanceof Error
          ? first.reason
          : new Error("dm_carrier_compose_publish_failed");
      }
    },
    whenReady: async (timeoutMs = 2_500) => {
      // Cross-partition needs Tauri · BC-only ready is not enough when both exist.
      if (tauriPorts.length > 0) {
        const flags = await Promise.all(
          tauriPorts.map(async (port) => (
            port.whenReady ? port.whenReady(timeoutMs) : true
          )),
        );
        return flags.some(Boolean);
      }
      const flags = await Promise.all(
        active.map(async (port) => (
          port.whenReady ? port.whenReady(timeoutMs) : true
        )),
      );
      return flags.some(Boolean);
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

const backendKind = (port: DmCarrierPort): "broadcast" | "tauri_event" | "other" => {
  if (port.kind === "broadcast") {
    return "broadcast";
  }
  if (port.kind === "tauri_event") {
    return "tauri_event";
  }
  return "other";
};
