/**
 * Cross-profile voice signaling via Tauri global events.
 * BroadcastChannel cannot cross WebView data_directory partitions ·
 * `@tauri-apps/api/event` emit/listen reaches sibling profile windows.
 * Soft L3 / AV Pass invent false · ≠ SFU · ≠ stranger hitch Pass.
 */

import type { VoiceSignalMessage, VoiceSignalingPort } from "./signaling";
import { decodeVoiceSignal, encodeVoiceSignal, isVoiceSignalPlaintext } from "./voice-call-signal";
import { isDesktopUiTauriShell } from "../shell/window-tauri";

/** Tauri event names allow only alphanumeric, `-`, `/`, `:`, `_` — no dots. */
export const VOICE_SIGNAL_TAURI_EVENT = "obscur-desktop-ui-voice-signal-v1" as const;

export type TauriEventVoiceSignalingPort = VoiceSignalingPort & Readonly<{
  channelName: string;
  close: () => void;
  kind: "tauri_event";
}>;

type TauriEventApi = Readonly<{
  emit: (event: string, payload?: unknown) => Promise<void>;
  listen: (
    event: string,
    handler: (event: { payload: unknown }) => void,
  ) => Promise<() => void>;
}>;

export type CreateTauriEventVoiceSignalingPortParams = Readonly<{
  /** Test inject. */
  eventApi?: TauriEventApi;
  /** Force enable when shell detect is false (tests). */
  forceEnable?: boolean;
}>;

export const createTauriEventVoiceSignalingPort = (
  params: CreateTauriEventVoiceSignalingPortParams = {},
): TauriEventVoiceSignalingPort | null => {
  const enabled = params.forceEnable === true
    || Boolean(params.eventApi)
    || isDesktopUiTauriShell();
  if (!enabled) {
    return null;
  }

  const listeners = new Set<(message: VoiceSignalMessage) => void>();
  let closed = false;
  let emitFn: TauriEventApi["emit"] | null = null;
  let unlisten: (() => void) | null = null;

  const fanout = (message: VoiceSignalMessage) => {
    for (const listener of [...listeners]) {
      listener(message);
    }
  };

  const onPayload = (payload: unknown) => {
    if (closed) {
      return;
    }
    const raw = typeof payload === "string" ? payload : "";
    if (!isVoiceSignalPlaintext(raw)) {
      return;
    }
    const message = decodeVoiceSignal(raw);
    if (!message) {
      return;
    }
    fanout(message);
  };

  const bindApi = (api: TauriEventApi) => {
    emitFn = api.emit;
    void api.listen(VOICE_SIGNAL_TAURI_EVENT, (event) => {
      onPayload(event.payload);
    }).then((stop) => {
      if (closed) {
        try {
          stop();
        } catch {
          // ignore
        }
        return;
      }
      unlisten = stop;
    }).catch(() => {
      // listen failed — publish may still work if emit bound
    });
  };

  if (params.eventApi) {
    bindApi(params.eventApi);
  } else {
    void import("@tauri-apps/api/event").then((mod) => {
      if (closed) {
        return;
      }
      bindApi({
        emit: (event, payload) => mod.emit(event, payload),
        listen: (event, handler) => mod.listen(event, handler),
      });
    }).catch(() => {
      // Tauri API unavailable
    });
  }

  return {
    kind: "tauri_event",
    channelName: VOICE_SIGNAL_TAURI_EVENT,
    publish: (message) => {
      if (closed) {
        return;
      }
      let plaintext: string;
      try {
        plaintext = encodeVoiceSignal(message);
      } catch {
        return;
      }
      const emit = emitFn;
      if (!emit) {
        void import("@tauri-apps/api/event").then((mod) => {
          if (closed) {
            return;
          }
          emitFn = (event, payload) => mod.emit(event, payload);
          void mod.emit(VOICE_SIGNAL_TAURI_EVENT, plaintext).catch(() => undefined);
        }).catch(() => undefined);
        return;
      }
      void emit(VOICE_SIGNAL_TAURI_EVENT, plaintext).catch(() => undefined);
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
        unlisten?.();
      } catch {
        // ignore
      }
      unlisten = null;
      emitFn = null;
      listeners.clear();
    },
  };
};
