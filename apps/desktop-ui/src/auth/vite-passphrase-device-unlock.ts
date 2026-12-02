import type { Passphrase } from "@dweb/crypto/passphrase";
import type { PublicKeyHex } from "@dweb/crypto/public-key-hex";
import { decryptPrivateKeyHex } from "@dweb/crypto/decrypt-private-key-hex";
import { derivePublicKeyHex } from "@dweb/crypto/derive-public-key-hex";
import { encryptPrivateKeyHex } from "@dweb/crypto/encrypt-private-key-hex";
import { generatePrivateKeyHex } from "@dweb/crypto/generate-private-key-hex";
import type { DeviceUnlockHandlers } from "@obscur/auth-engine";
import { UnlockRateLimitError } from "./unlock-attempt-rate-limit";
import { resolveTauriInvoke } from "../shell/window-tauri";
import {
  AUTH_STORAGE_LOCK_CMD,
  AUTH_STORAGE_UNLOCK_PASSPHRASE_CMD,
  createNativeAuthStorePorts,
} from "./native-auth-store-ports";

/**
 * Cut 4.4 / 11.1 / K2d / K2e / K67 — Vite passphrase DeviceUnlockHandlers + identity bootstrap.
 * Reads/writes `obscur.identity.record::${profileId}` — same key convention as Next, no pwa import.
 * Does NOT invent a parallel PDK opener (Cut 3 fence) — when Tauri is present, unlock/lock
 * go through AuthStorePorts (shell cmds).
 */

export const NATIVE_STORAGE_UNLOCK_PASSPHRASE_CMD = AUTH_STORAGE_UNLOCK_PASSPHRASE_CMD;

export const NATIVE_STORAGE_LOCK_CMD = AUTH_STORAGE_LOCK_CMD;

const UNLOCK_RATE_LIMITED_PREFIX = "UNLOCK_RATE_LIMITED:";

/** Parse Tauri / kernel rate-limit error shape. */
export const parseUnlockRateLimitedMessage = (
  message: string,
): number | null => {
  const trimmed = message.trim();
  const idx = trimmed.indexOf(UNLOCK_RATE_LIMITED_PREFIX);
  if (idx < 0) {
    return null;
  }
  const raw = trimmed.slice(idx + UNLOCK_RATE_LIMITED_PREFIX.length).split(/\s|:/)[0] ?? "";
  const retryAfterMs = Number.parseInt(raw, 10);
  return Number.isFinite(retryAfterMs) && retryAfterMs >= 0 ? retryAfterMs : null;
};

export type NativeStorageUnlockInvoke = (
  profileId: string,
  passphrase: string,
) => Promise<string>;

const defaultNativeStorageUnlockInvoke: NativeStorageUnlockInvoke = async (
  profileId,
  passphrase,
) => createNativeAuthStorePorts({ profileId }).unlockWithPassphrase(passphrase);

/** Best-effort native storage unlock after identity decrypt; skip when Tauri absent. */
export const maybeInvokeNativeStorageUnlockPassphrase = async (params: Readonly<{
  profileId: string;
  passphrase: string;
  invokeNativeStorageUnlock?: NativeStorageUnlockInvoke | null;
}>): Promise<void> => {
  const invokeFn = params.invokeNativeStorageUnlock === undefined
    ? defaultNativeStorageUnlockInvoke
    : params.invokeNativeStorageUnlock;
  if (invokeFn === null) {
    return;
  }
  if (
    params.invokeNativeStorageUnlock === undefined
    && resolveTauriInvoke() === null
  ) {
    return;
  }
  try {
    await invokeFn(params.profileId, params.passphrase);
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    const retryAfterMs = parseUnlockRateLimitedMessage(message);
    if (retryAfterMs !== null) {
      throw new UnlockRateLimitError(retryAfterMs);
    }
    throw error instanceof Error ? error : new Error(message);
  }
};

export type NativeStorageLockInvoke = (profileId: string) => Promise<void>;

const defaultNativeStorageLockInvoke: NativeStorageLockInvoke = async (profileId) => {
  await createNativeAuthStorePorts({ profileId }).lock();
};

/**
 * K2e — best-effort native storage lock before remaster session clear.
 * Skip when Tauri absent. Failures are swallowed by callers that still clear UI session
 * (kernel Cut 0.4 owns clear-DB refuse when PDK missing).
 */
export const maybeInvokeNativeStorageLock = async (params: Readonly<{
  profileId: string;
  invokeNativeStorageLock?: NativeStorageLockInvoke | null;
}>): Promise<{ ok: true } | { ok: false; message: string }> => {
  const invokeFn = params.invokeNativeStorageLock === undefined
    ? defaultNativeStorageLockInvoke
    : params.invokeNativeStorageLock;
  if (invokeFn === null) {
    return { ok: true };
  }
  if (
    params.invokeNativeStorageLock === undefined
    && resolveTauriInvoke() === null
  ) {
    return { ok: true };
  }
  try {
    await invokeFn(params.profileId);
    return { ok: true };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return { ok: false, message };
  }
};

export const VITE_IDENTITY_RECORD_STORAGE_BASE_KEY = "obscur.identity.record";

export type ViteIdentityRecord = Readonly<{
  encryptedPrivateKey: string;
  publicKeyHex: string;
  username?: string;
}>;

export const getViteIdentityRecordStorageKey = (profileId: string): string => (
  `${VITE_IDENTITY_RECORD_STORAGE_BASE_KEY}::${profileId}`
);

const isRecord = (value: unknown): value is Record<string, unknown> => (
  typeof value === "object" && value !== null
);

export const parseViteIdentityRecord = (value: unknown): ViteIdentityRecord | null => {
  if (!isRecord(value)) {
    return null;
  }
  if (typeof value.encryptedPrivateKey !== "string" || typeof value.publicKeyHex !== "string") {
    return null;
  }
  return {
    encryptedPrivateKey: value.encryptedPrivateKey,
    publicKeyHex: value.publicKeyHex,
    username: typeof value.username === "string" ? value.username : undefined,
  };
};

export const readViteIdentityRecord = (profileId: string): ViteIdentityRecord | null => {
  if (typeof window === "undefined") {
    return null;
  }
  const keys = [
    getViteIdentityRecordStorageKey(profileId),
    `identity::${profileId}`,
  ];
  for (const key of keys) {
    const raw = window.localStorage.getItem(key);
    if (!raw) {
      continue;
    }
    try {
      const parsed = parseViteIdentityRecord(JSON.parse(raw));
      if (parsed) {
        return parsed;
      }
    } catch {
      // continue
    }
  }
  return null;
};

export const writeViteIdentityRecord = (
  profileId: string,
  record: ViteIdentityRecord,
): void => {
  if (typeof window === "undefined") {
    return;
  }
  window.localStorage.setItem(
    getViteIdentityRecordStorageKey(profileId),
    JSON.stringify(record),
  );
};

/**
 * Cut 11.1 — create passphrase-protected identity for empty Vite device.
 * Plane 1–2 only — ≠ Continuity Pass.
 */
export const createVitePassphraseIdentity = async (params: Readonly<{
  profileId: string;
  passphrase: Passphrase;
  username?: string;
}>): Promise<ViteIdentityRecord> => {
  const passphrase = params.passphrase.trim();
  if (passphrase.length < 8) {
    throw new Error("Passphrase must be at least 8 characters");
  }
  const privateKeyHex = generatePrivateKeyHex();
  const publicKeyHex = derivePublicKeyHex(privateKeyHex);
  const encryptedPrivateKey = await encryptPrivateKeyHex({
    privateKeyHex,
    passphrase: passphrase as Passphrase,
  });
  const record: ViteIdentityRecord = {
    encryptedPrivateKey,
    publicKeyHex,
    username: params.username?.trim() || undefined,
  };
  writeViteIdentityRecord(params.profileId, record);
  return record;
};

export type CreateVitePassphraseDeviceUnlockHandlersParams = Readonly<{
  readIdentityRecord?: (profileId: string) => ViteIdentityRecord | null;
  /**
   * K2d — inject Tauri storage unlock; `null` forces identity-only (lab).
   * Default: invoke when Tauri present, skip when absent.
   */
  invokeNativeStorageUnlock?: NativeStorageUnlockInvoke | null;
}>;

export const createVitePassphraseDeviceUnlockHandlers = (
  params: CreateVitePassphraseDeviceUnlockHandlersParams = {},
): DeviceUnlockHandlers => {
  const readIdentity = params.readIdentityRecord ?? readViteIdentityRecord;

  return {
    unlockWithPassphrase: async (request) => {
      const record = readIdentity(request.profileId);
      if (!record) {
        throw new Error("No device password unlock material for profile");
      }
      if (record.publicKeyHex.toLowerCase() !== request.expectedPublicKeyHex.toLowerCase()) {
        throw new Error("Identity does not match stored identity");
      }
      try {
        const privateKeyHex = await decryptPrivateKeyHex({
          payload: record.encryptedPrivateKey,
          passphrase: request.passphrase,
        });
        const derived = derivePublicKeyHex(privateKeyHex);
        if (derived.toLowerCase() !== request.expectedPublicKeyHex.toLowerCase()) {
          throw new Error("Incorrect password");
        }
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        if (/incorrect|password|passphrase|authenticate|decrypt/i.test(message)) {
          throw new Error("Incorrect password");
        }
        throw error;
      }
      await maybeInvokeNativeStorageUnlockPassphrase({
        profileId: request.profileId,
        passphrase: request.passphrase,
        invokeNativeStorageUnlock: params.invokeNativeStorageUnlock,
      });
      return {
        profileId: request.profileId,
        publicKeyHex: request.expectedPublicKeyHex as PublicKeyHex,
        staySignedInApplied: request.staySignedIn !== false,
      };
    },
    unlockWithPrivateKey: async () => {
      throw new Error("Unsupported: Vite native door is passphrase unlock only");
    },
    revokeDeviceUnlockMaterial: async () => undefined,
  };
};
