/**
 * Hub CX — VoiceSignalingPort over BroadcastChannel (same-origin dual-tab / dual-profile).
 * Shared channel (not profile-scoped) so profile A↔B hitch works on one origin ·
 * routing stays via toPeerId/fromPeerId · ≠ R5f stranger hitch invent · ≠ Soft L3 hung-dial.
 */

import type { VoiceSignalMessage, VoiceSignalingPort } from "./signaling";
import { decodeVoiceSignal, encodeVoiceSignal, isVoiceSignalPlaintext } from "./voice-call-signal";

/** Shared same-origin channel — do not scope by profileId (breaks dual-profile hitch). */
export const VITE_VOICE_SIGNAL_CHANNEL_PREFIX = "obscur.desktop-ui.voice.signal.v1";
export const VITE_VOICE_SIGNAL_SHARED_CHANNEL = `${VITE_VOICE_SIGNAL_CHANNEL_PREFIX}::shared` as const;

export type BroadcastChannelVoiceSignalingPort = VoiceSignalingPort & Readonly<{
  /** Channel name (tests / honesty). */
  channelName: string;
  /** Close underlying BroadcastChannel. */
  close: () => void;
  kind: "broadcast";
}>;

export type CreateBroadcastChannelVoiceSignalingPortParams = Readonly<{
  /**
   * Retained for call-site compat · ignored for channel naming (shared bus).
   * Dual-profile hitch requires one channel for all profiles on this origin.
   */
  profileId?: string;
  /** Test inject. */
  channelFactory?: (name: string) => BroadcastChannel;
}>;

/** @deprecated Prefer VITE_VOICE_SIGNAL_SHARED_CHANNEL — profile scoping broke A↔B hitch. */
export const getViteVoiceSignalChannelName = (_profileId?: string): string => (
  VITE_VOICE_SIGNAL_SHARED_CHANNEL
);

export const createBroadcastChannelVoiceSignalingPort = (
  params: CreateBroadcastChannelVoiceSignalingPortParams = {},
): BroadcastChannelVoiceSignalingPort | null => {
  if (typeof BroadcastChannel === "undefined" && !params.channelFactory) {
    return null;
  }
  const channelName = VITE_VOICE_SIGNAL_SHARED_CHANNEL;
  const listeners = new Set<(message: VoiceSignalMessage) => void>();
  let closed = false;

  const factory = params.channelFactory
    ?? ((name: string) => new BroadcastChannel(name));
  let channel: BroadcastChannel;
  try {
    channel = factory(channelName);
  } catch {
    return null;
  }

  const fanout = (message: VoiceSignalMessage) => {
    for (const listener of [...listeners]) {
      listener(message);
    }
  };

  const onMessage = (event: MessageEvent) => {
    if (closed) {
      return;
    }
    const raw = typeof event.data === "string" ? event.data : "";
    if (!isVoiceSignalPlaintext(raw)) {
      return;
    }
    const message = decodeVoiceSignal(raw);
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
      const plaintext = encodeVoiceSignal(message);
      try {
        channel.postMessage(plaintext);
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
