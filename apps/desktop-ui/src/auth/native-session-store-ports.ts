/**
 * K70 — native SessionStore via Tauri shell cmds.
 * Soft L3 invent / Continuity invent / dual_login invent / Tor Verified not claimed.
 */

import { resolveTauriInvoke } from "../shell/window-tauri";
import type {
  SessionStoreInitResult,
  SessionStorePorts,
  SessionStoreStatus,
} from "./session-store-ports";

export const SESSION_STATUS_CMD = "get_session_status" as const;
export const SESSION_INIT_CMD = "init_native_session" as const;
export const SESSION_CLEAR_CMD = "clear_native_session" as const;
export const SESSION_FORCE_RESTORE_CMD = "desktop_force_session_restore" as const;
export const SESSION_BIND_LEASE_CMD = "desktop_bind_session_lease" as const;

type TauriInvoke = <T>(cmd: string, args?: Record<string, unknown>) => Promise<T>;

type StatusWire = Readonly<{
  isActive?: unknown;
  is_active?: unknown;
  npub?: unknown;
  isNative?: unknown;
  is_native?: unknown;
}>;

type InitWire = Readonly<{
  success?: unknown;
  npub?: unknown;
  message?: unknown;
}>;

const mapStatus = (wire: StatusWire): SessionStoreStatus => {
  const npubRaw = wire.npub;
  return {
    isActive: Boolean(wire.isActive ?? wire.is_active),
    npub: typeof npubRaw === "string" && npubRaw.trim() ? npubRaw.trim() : null,
    isNative: Boolean(wire.isNative ?? wire.is_native),
  };
};

const mapInit = (wire: InitWire): SessionStoreInitResult => {
  const npubRaw = wire.npub;
  const messageRaw = wire.message;
  return {
    success: Boolean(wire.success),
    npub: typeof npubRaw === "string" && npubRaw.trim() ? npubRaw.trim() : null,
    message: typeof messageRaw === "string" && messageRaw.trim()
      ? messageRaw.trim()
      : null,
  };
};

export const createNativeSessionStorePorts = (params: Readonly<{
  /** Inject Tauri invoke; omit to use resolveTauriInvoke(). */
  invoke?: TauriInvoke | null;
}> = {}): SessionStorePorts => {
  const resolveInvoke = (): TauriInvoke => {
    if (params.invoke === null) {
      throw new Error("SessionStore Tauri invoke unavailable");
    }
    if (params.invoke !== undefined) {
      return params.invoke;
    }
    const invoke = resolveTauriInvoke();
    if (!invoke) {
      throw new Error("SessionStore Tauri invoke unavailable");
    }
    return invoke;
  };

  return {
    getStatus: async () => {
      const invoke = resolveInvoke();
      const wire = await invoke<StatusWire>(SESSION_STATUS_CMD);
      return mapStatus(wire ?? {});
    },

    init: async (nsec) => {
      const trimmed = nsec.trim();
      if (!trimmed) {
        throw new Error("nsec_required");
      }
      const invoke = resolveInvoke();
      const wire = await invoke<InitWire>(SESSION_INIT_CMD, { nsec: trimmed });
      return mapInit(wire ?? {});
    },

    clear: async () => {
      const invoke = resolveInvoke();
      await invoke<void>(SESSION_CLEAR_CMD);
    },

    forceRestore: async (expectedPubkeyHex) => {
      const invoke = resolveInvoke();
      const expected = expectedPubkeyHex?.trim() || undefined;
      const wire = await invoke<StatusWire>(SESSION_FORCE_RESTORE_CMD, {
        expectedPubkeyHex: expected ?? null,
      });
      return mapStatus(wire ?? {});
    },

    bindLease: async (publicKeyHex, profileId) => {
      const pubkey = publicKeyHex.trim();
      if (!pubkey) {
        throw new Error("public_key_hex_required");
      }
      const invoke = resolveInvoke();
      const wire = await invoke<StatusWire>(SESSION_BIND_LEASE_CMD, {
        publicKeyHex: pubkey,
        profileId: profileId?.trim() || null,
      });
      return mapStatus(wire ?? {});
    },
  };
};
