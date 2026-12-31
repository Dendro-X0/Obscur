/**
 * Same-origin dual-profile CAS blob carrier (BroadcastChannel).
 * Cross-partition windows still need Tauri event compose · ≠ DHT Pass.
 */

import {
  decodeCasBlobCarrierFrame,
  encodeCasBlobCarrierFrame,
  isCasBlobCarrierPlaintext,
  type CasBlobCarrierFrame,
} from "./cas-blob-carrier-codec";
import type { CasBlobCarrierPort } from "./cas-blob-carrier-port";

export const VITE_CAS_BLOB_CARRIER_CHANNEL = "obscur.desktop-ui.cas.v1::shared" as const;

export type CreateBroadcastChannelCasBlobCarrierParams = Readonly<{
  channelFactory?: (name: string) => BroadcastChannel;
}>;

export const createBroadcastChannelCasBlobCarrier = (
  params: CreateBroadcastChannelCasBlobCarrierParams = {},
): CasBlobCarrierPort | null => {
  if (typeof BroadcastChannel === "undefined" && !params.channelFactory) {
    return null;
  }
  const channelName = VITE_CAS_BLOB_CARRIER_CHANNEL;
  const listeners = new Set<(frame: CasBlobCarrierFrame) => void>();
  let closed = false;

  const factory = params.channelFactory
    ?? ((name: string) => new BroadcastChannel(name));
  let channel: BroadcastChannel;
  try {
    channel = factory(channelName);
  } catch {
    return null;
  }

  const fanout = (frame: CasBlobCarrierFrame) => {
    for (const listener of [...listeners]) {
      listener(frame);
    }
  };

  const onMessage = (event: MessageEvent) => {
    if (closed) {
      return;
    }
    const raw = typeof event.data === "string" ? event.data : "";
    if (!isCasBlobCarrierPlaintext(raw)) {
      return;
    }
    const frame = decodeCasBlobCarrierFrame(raw);
    if (!frame) {
      return;
    }
    fanout(frame);
  };

  channel.addEventListener("message", onMessage);

  return {
    kind: "broadcast",
    channelName,
    publish: (frame) => {
      if (closed) {
        return;
      }
      try {
        channel.postMessage(encodeCasBlobCarrierFrame(frame));
      } catch {
        // best-effort
      }
    },
    subscribe: (listener) => {
      listeners.add(listener);
      return () => {
        listeners.delete(listener);
      };
    },
    close: () => {
      if (closed) {
        return;
      }
      closed = true;
      try {
        channel.removeEventListener("message", onMessage);
        channel.close();
      } catch {
        // ignore
      }
      listeners.clear();
    },
  };
};
