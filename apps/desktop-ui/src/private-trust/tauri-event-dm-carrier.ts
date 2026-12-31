/**
 * Cross-profile DM carrier via Tauri global events.
 * BroadcastChannel cannot cross WebView data_directory partitions ·
 * `@tauri-apps/api/event` emit/listen reaches sibling profile windows.
 * Soft L3 / Pass invent false · ≠ Nostr auto-contact.
 */

import {
  decodeDmCarrierMessage,
  encodeDmCarrierMessage,
  isDmCarrierPlaintext,
  type DmCarrierMessage,
} from "./dm-carrier-codec";
import type { DmCarrierPort } from "./broadcast-channel-dm-carrier";
import { isDesktopUiTauriShell } from "../shell/window-tauri";

/** Tauri event names allow only alphanumeric, `-`, `/`, `:`, `_` — no dots. */
export const DM_CARRIER_TAURI_EVENT = "obscur-desktop-ui-dm-v1" as const;

export type TauriEventDmCarrierPort = DmCarrierPort & Readonly<{
  kind: "tauri_event";
}>;

type TauriEventApi = Readonly<{
  emit: (event: string, payload?: unknown) => Promise<void>;
  listen: (
    event: string,
    handler: (event: { payload: unknown }) => void,
  ) => Promise<() => void>;
}>;

export type CreateTauriEventDmCarrierParams = Readonly<{
  /** Test inject. */
  eventApi?: TauriEventApi;
  /** Force enable when shell detect is false (tests). */
  forceEnable?: boolean;
}>;

export const createTauriEventDmCarrier = (
  params: CreateTauriEventDmCarrierParams = {},
): TauriEventDmCarrierPort | null => {
  const enabled = params.forceEnable === true
    || Boolean(params.eventApi)
    || isDesktopUiTauriShell();
  if (!enabled) {
    return null;
  }

  const listeners = new Set<(message: DmCarrierMessage) => void>();
  let closed = false;
  let emitFn: TauriEventApi["emit"] | null = null;
  let unlisten: (() => void) | null = null;
  let listenBound = false;
  const readyWaiters = new Set<(ok: boolean) => void>();

  const fanout = (message: DmCarrierMessage) => {
    for (const listener of [...listeners]) {
      listener(message);
    }
  };

  const noteReady = (): void => {
    if (!emitFn || !listenBound) {
      return;
    }
    for (const waiter of [...readyWaiters]) {
      readyWaiters.delete(waiter);
      waiter(true);
    }
  };

  const onPayload = (payload: unknown) => {
    if (closed) {
      return;
    }
    // Tauri may deliver string or { payload }-shaped wraps · accept string only.
    const raw = typeof payload === "string"
      ? payload
      : (payload && typeof payload === "object" && "payload" in (payload as object)
        ? String((payload as { payload?: unknown }).payload ?? "")
        : "");
    if (!isDmCarrierPlaintext(raw)) {
      return;
    }
    const message = decodeDmCarrierMessage(raw);
    if (!message) {
      return;
    }
    fanout(message);
  };

  const bindApi = (api: TauriEventApi) => {
    emitFn = api.emit;
    void api.listen(DM_CARRIER_TAURI_EVENT, (event) => {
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
      listenBound = true;
      noteReady();
    }).catch(() => {
      // listen failed — emit alone cannot receive peer CRM
      listenBound = false;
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

  const waitEmit = async (timeoutMs: number): Promise<TauriEventApi["emit"] | null> => {
    if (closed) {
      return null;
    }
    if (emitFn) {
      return emitFn;
    }
    const started = Date.now();
    while (!closed && Date.now() - started < timeoutMs) {
      if (emitFn) {
        return emitFn;
      }
      await new Promise((resolve) => setTimeout(resolve, 20));
    }
    return emitFn;
  };

  return {
    kind: "tauri_event",
    channelName: DM_CARRIER_TAURI_EVENT,
    publish: async (message) => {
      if (closed) {
        throw new Error("dm_carrier_closed");
      }
      const plaintext = encodeDmCarrierMessage(message);
      const emit = await waitEmit(2_500);
      if (!emit) {
        throw new Error("dm_carrier_tauri_not_ready");
      }
      await emit(DM_CARRIER_TAURI_EVENT, plaintext);
    },
    whenReady: async (timeoutMs = 2_500) => {
      if (closed) {
        return false;
      }
      // Cross-window CRM/DM needs listen bound · emit-only "ready" drops peer events forever.
      if (emitFn && listenBound) {
        return true;
      }
      return await new Promise<boolean>((resolve) => {
        const timer = setTimeout(() => {
          readyWaiters.delete(onReady);
          resolve(Boolean(emitFn && listenBound));
        }, timeoutMs);
        const onReady = (ok: boolean): void => {
          clearTimeout(timer);
          resolve(ok);
        };
        readyWaiters.add(onReady);
        noteReady();
      });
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
      for (const waiter of [...readyWaiters]) {
        readyWaiters.delete(waiter);
        waiter(false);
      }
      try {
        unlisten?.();
      } catch {
        // ignore
      }
      unlisten = null;
      emitFn = null;
      listenBound = false;
      listeners.clear();
    },
  };
};
