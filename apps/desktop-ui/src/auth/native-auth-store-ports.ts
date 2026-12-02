/**
 * K67/K70 — native AuthStore via Tauri shell cmds (not engine_invoke).
 * Soft L3 invent / Continuity invent / Tor Verified not claimed.
 */

import { resolveTauriInvoke } from "../shell/window-tauri";
import type {
  AuthStoreBootPhase,
  AuthStoreBootSnapshot,
  AuthStoreGetBootSnapshotParams,
  AuthStorePorts,
} from "./auth-store-ports";

export const AUTH_BOOT_SNAPSHOT_CMD = "auth_boot_snapshot" as const;
export const AUTH_STORAGE_UNLOCK_PASSPHRASE_CMD =
  "desktop_storage_at_rest_unlock_passphrase" as const;
export const AUTH_STORAGE_UNLOCK_KEY_CMD =
  "desktop_storage_at_rest_unlock" as const;
export const AUTH_STORAGE_RESTORE_KEYCHAIN_CMD =
  "desktop_storage_at_rest_restore_keychain" as const;
export const AUTH_STORAGE_LOCK_CMD = "desktop_storage_at_rest_lock" as const;

type TauriInvoke = <T>(cmd: string, args?: Record<string, unknown>) => Promise<T>;

type BootWire = Readonly<{
  profileId?: unknown;
  profile_id?: unknown;
  phase?: unknown;
  storedPublicKeyHex?: unknown;
  stored_public_key_hex?: unknown;
  sessionPublicKeyHex?: unknown;
  session_public_key_hex?: unknown;
  keychainPresent?: unknown;
  keychain_present?: unknown;
  restoreEligible?: unknown;
  restore_eligible?: unknown;
  atUnixMs?: unknown;
  at_unix_ms?: unknown;
}>;

const normalizePhase = (phase: unknown): AuthStoreBootPhase => {
  switch (phase) {
    case "unlocked":
    case "locked":
    case "mismatch":
    case "error":
    case "pending":
      return phase;
    default:
      return "pending";
  }
};

const mapBootSnapshot = (wire: BootWire, fallbackProfileId: string): AuthStoreBootSnapshot => {
  const profileRaw = wire.profileId ?? wire.profile_id;
  const profileId = typeof profileRaw === "string" && profileRaw.trim()
    ? profileRaw.trim()
    : fallbackProfileId;
  const storedRaw = wire.storedPublicKeyHex ?? wire.stored_public_key_hex;
  const sessionRaw = wire.sessionPublicKeyHex ?? wire.session_public_key_hex;
  const atRaw = wire.atUnixMs ?? wire.at_unix_ms;
  return {
    profileId,
    phase: normalizePhase(wire.phase),
    storedPublicKeyHex: typeof storedRaw === "string" && storedRaw.trim()
      ? storedRaw.trim()
      : null,
    sessionPublicKeyHex: typeof sessionRaw === "string" && sessionRaw.trim()
      ? sessionRaw.trim()
      : null,
    keychainPresent: Boolean(wire.keychainPresent ?? wire.keychain_present),
    restoreEligible: Boolean(wire.restoreEligible ?? wire.restore_eligible),
    atUnixMs: typeof atRaw === "number" ? atRaw : Date.now(),
  };
};

export const createNativeAuthStorePorts = (params: Readonly<{
  profileId: string;
  /** Inject Tauri invoke; omit to use resolveTauriInvoke(). */
  invoke?: TauriInvoke | null;
}>): AuthStorePorts => {
  const profileId = params.profileId.trim() || "default";

  const resolveInvoke = (): TauriInvoke => {
    if (params.invoke === null) {
      throw new Error("AuthStore Tauri invoke unavailable");
    }
    if (params.invoke !== undefined) {
      return params.invoke;
    }
    const invoke = resolveTauriInvoke();
    if (!invoke) {
      throw new Error("AuthStore Tauri invoke unavailable");
    }
    return invoke;
  };

  return {
    getBootSnapshot: async (boot?: AuthStoreGetBootSnapshotParams) => {
      const invoke = resolveInvoke();
      const wire = await invoke<BootWire>(AUTH_BOOT_SNAPSHOT_CMD, {
        expectedPubkeyHex: boot?.expectedPubkeyHex ?? null,
        restoreEligible: boot?.restoreEligible ?? false,
      });
      return mapBootSnapshot(wire ?? {}, profileId);
    },

    unlockWithPassphrase: async (passphrase) => {
      const trimmed = passphrase.trim();
      if (!trimmed) {
        throw new Error("passphrase_required");
      }
      const invoke = resolveInvoke();
      return invoke<string>(AUTH_STORAGE_UNLOCK_PASSPHRASE_CMD, {
        profileId,
        passphrase: trimmed,
      });
    },

    unlockWithKeyMaterial: async (keyMaterialB64) => {
      const trimmed = keyMaterialB64.trim();
      if (!trimmed) {
        throw new Error("key_material_required");
      }
      const invoke = resolveInvoke();
      await invoke<void>(AUTH_STORAGE_UNLOCK_KEY_CMD, {
        profileId,
        keyMaterialB64: trimmed,
      });
    },

    restoreKeychain: async () => {
      const invoke = resolveInvoke();
      const raw = await invoke<string | null>(AUTH_STORAGE_RESTORE_KEYCHAIN_CMD, {
        profileId,
      });
      if (typeof raw === "string" && raw.trim()) {
        return raw.trim();
      }
      return null;
    },

    lock: async () => {
      const invoke = resolveInvoke();
      await invoke<void>(AUTH_STORAGE_LOCK_CMD, { profileId });
    },
  };
};
