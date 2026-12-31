/**
 * Remaster same-origin dual-profile DM carrier (BroadcastChannel).
 * Shared channel · routing via toPeerId/fromPeerId ·
 * publish only when caller proves trusted CRM · ≠ invent contacts from inbound.
 */

import {
  decodeDmCarrierMessage,
  encodeDmCarrierMessage,
  isDmCarrierPlaintext,
  type DmCarrierMessage,
} from "./dm-carrier-codec";

export const VITE_DM_CARRIER_CHANNEL_PREFIX = "obscur.desktop-ui.dm.v1";
export const VITE_DM_CARRIER_SHARED_CHANNEL = `${VITE_DM_CARRIER_CHANNEL_PREFIX}::shared` as const;

export type DmCarrierPort = Readonly<{
  kind: "broadcast" | "tauri_event" | "composed" | "other";
  channelName: string;
  /**
   * May be async (Tauri emit). Callers that care about cross-window CRM
   * should await Promise.resolve(publish(...)).
   */
  publish: (message: DmCarrierMessage) => void | Promise<void>;
  subscribe: (listener: (message: DmCarrierMessage) => void) => () => void;
  close: () => void;
  /** Wait until backend can emit (Tauri API bind). BC always true. */
  whenReady?: (timeoutMs?: number) => Promise<boolean>;
}>;

export type CreateBroadcastChannelDmCarrierParams = Readonly<{
  /** Retained for call-site compat · ignored for channel naming. */
  profileId?: string;
  channelFactory?: (name: string) => BroadcastChannel;
}>;

export const createBroadcastChannelDmCarrier = (
  params: CreateBroadcastChannelDmCarrierParams = {},
): DmCarrierPort | null => {
  if (typeof BroadcastChannel === "undefined" && !params.channelFactory) {
    return null;
  }
  const channelName = VITE_DM_CARRIER_SHARED_CHANNEL;
  const listeners = new Set<(message: DmCarrierMessage) => void>();
  let closed = false;

  const factory = params.channelFactory
    ?? ((name: string) => new BroadcastChannel(name));
  let channel: BroadcastChannel;
  try {
    channel = factory(channelName);
  } catch {
    return null;
  }

  const fanout = (message: DmCarrierMessage) => {
    for (const listener of [...listeners]) {
      listener(message);
    }
  };

  const onMessage = (event: MessageEvent) => {
    if (closed) {
      return;
    }
    const raw = typeof event.data === "string" ? event.data : "";
    if (!isDmCarrierPlaintext(raw)) {
      return;
    }
    const message = decodeDmCarrierMessage(raw);
    if (!message) {
      return;
    }
    fanout(message);
  };

  channel.addEventListener("message", onMessage);

  return {
    kind: "broadcast",
    channelName,
    publish: (message) => {
      if (closed) {
        return;
      }
      const plaintext = encodeDmCarrierMessage(message);
      try {
        channel.postMessage(plaintext);
      } catch {
        // best-effort
      }
    },
    whenReady: async () => !closed,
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
