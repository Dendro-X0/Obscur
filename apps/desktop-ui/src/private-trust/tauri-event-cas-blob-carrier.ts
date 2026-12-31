/**
 * Cross-profile CAS blob carrier via Tauri global events.
 * BroadcastChannel dies across WebView data_directory partitions ·
 * emit/listen reaches sibling profile windows · ≠ DHT / Continuity Pass.
 */

import {
  decodeCasBlobCarrierFrame,
  encodeCasBlobCarrierFrame,
  isCasBlobCarrierPlaintext,
  type CasBlobCarrierFrame,
} from "./cas-blob-carrier-codec";
import type { CasBlobCarrierPort } from "./cas-blob-carrier-port";
import { isDesktopUiTauriShell } from "../shell/window-tauri";

export const CAS_BLOB_CARRIER_TAURI_EVENT = "obscur-desktop-ui-cas-v1" as const;

export type TauriEventCasBlobCarrierPort = CasBlobCarrierPort & Readonly<{
  kind: "tauri_event";
}>;

type TauriEventApi = Readonly<{
  emit: (event: string, payload?: unknown) => Promise<void>;
  listen: (
    event: string,
    handler: (event: { payload: unknown }) => void,
  ) => Promise<() => void>;
}>;

export type CreateTauriEventCasBlobCarrierParams = Readonly<{
  eventApi?: TauriEventApi;
  forceEnable?: boolean;
}>;

export const createTauriEventCasBlobCarrier = (
  params: CreateTauriEventCasBlobCarrierParams = {},
): TauriEventCasBlobCarrierPort | null => {
  const enabled = params.forceEnable === true
    || Boolean(params.eventApi)
    || isDesktopUiTauriShell();
  if (!enabled) {
    return null;
  }

  const listeners = new Set<(frame: CasBlobCarrierFrame) => void>();
  let closed = false;
  let emitFn: TauriEventApi["emit"] | null = null;
  let unlisten: (() => void) | null = null;

  const fanout = (frame: CasBlobCarrierFrame) => {
    for (const listener of [...listeners]) {
      listener(frame);
    }
  };

  const onPayload = (payload: unknown) => {
    if (closed) {
      return;
    }
    const raw = typeof payload === "string" ? payload : "";
    if (!isCasBlobCarrierPlaintext(raw)) {
      return;
    }
    const frame = decodeCasBlobCarrierFrame(raw);
    if (!frame) {
      return;
    }
    fanout(frame);
  };

  const bindApi = (api: TauriEventApi) => {
    emitFn = api.emit;
    void api.listen(CAS_BLOB_CARRIER_TAURI_EVENT, (event) => {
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
      // listen failed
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
    channelName: CAS_BLOB_CARRIER_TAURI_EVENT,
    publish: (frame) => {
      if (closed) {
        return;
      }
      let plaintext: string;
      try {
        plaintext = encodeCasBlobCarrierFrame(frame);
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
          void mod.emit(CAS_BLOB_CARRIER_TAURI_EVENT, plaintext).catch(() => undefined);
        }).catch(() => undefined);
        return;
      }
      void emit(CAS_BLOB_CARRIER_TAURI_EVENT, plaintext).catch(() => undefined);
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
