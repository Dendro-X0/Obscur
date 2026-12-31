import type { Passphrase } from "@dweb/crypto/passphrase";
import type { PublicKeyHex } from "@dweb/crypto/public-key-hex";
import { decryptPrivateKeyHex } from "@dweb/crypto/decrypt-private-key-hex";
import { derivePublicKeyHex } from "@dweb/crypto/derive-public-key-hex";
import { encryptPrivateKeyHex } from "@dweb/crypto/encrypt-private-key-hex";
import { generatePrivateKeyHex } from "@dweb/crypto/generate-private-key-hex";
import type { DeviceUnlockHandlers } from "@obscur/auth-engine";
import { UnlockRateLimitError } from "./unlock-attempt-rate-limit";
import {
  isDesktopUiTauriShell,
  resolveTauriInvoke,
} from "../shell/window-tauri";
import {
  AUTH_STORAGE_LOCK_CMD,
  AUTH_STORAGE_UNLOCK_PASSPHRASE_CMD,
  createNativeAuthStorePorts,
} from "./native-auth-store-ports";
import { createNativeSessionStorePorts } from "./native-session-store-ports";
import {
  mirrorViteIdentityRecordDurable,
  readViteIdentityRecordDurable,
} from "./durable-identity-appdata";
import { bindAccountSpineIdentityFace } from "../account-spine-as1";
import { clearAccountSpineCrmOnIdentityRecreate } from "../account-spine-crm-as2";

/**
 * Cut 4.4 / 11.1 / K2d / K2e / K67 / PP1 — Vite passphrase DeviceUnlockHandlers + identity bootstrap.
 * Reads/writes `obscur.identity.record::${profileId}` — same key convention as Next, no pwa import.
 * PP1 mirrors encrypted identity to AppData sidecar · ≠ Continuity Pass invent.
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
    // Best-effort: passphrase identity unlock already succeeded. PDK/storage
    // open must not convert a valid account into opaque `session_inactive`.
    console.warn(
      "[obscur] native storage unlock skipped after identity ok:",
      message || "(empty)",
    );
  }
};

export type NativeStorageLockInvoke = (profileId: string) => Promise<void>;

const defaultNativeStorageLockInvoke: NativeStorageLockInvoke = async (profileId) => {
  await createNativeAuthStorePorts({ profileId }).lock();
};

/**
 * Remaster unlock → K40 kernel lease bind so engine send is not stuck on
 * "active session lease required". Best-effort when Tauri absent.
 */
export const maybeBindKernelSessionLease = async (params: Readonly<{
  profileId: string;
  publicKeyHex: string;
}>): Promise<{ ok: true } | { ok: false; message: string }> => {
  if (resolveTauriInvoke() === null) {
    return { ok: true };
  }
  const pubkey = params.publicKeyHex.trim();
  if (!pubkey) {
    return { ok: false, message: "public_key_hex_required" };
  }
  try {
    await createNativeSessionStorePorts().bindLease(pubkey, params.profileId);
    return { ok: true };
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    return { ok: false, message };
  }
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

/** Legacy passwordless stub — must never be JSON.parsed as an Argon2 envelope. */
export const PASSWORDLESS_NATIVE_ONLY_SENTINEL = "__obscur_native_only__" as const;

export type ViteIdentityRecord = Readonly<{
  encryptedPrivateKey: string;
  publicKeyHex: string;
  username?: string;
}>;

export const getViteIdentityRecordStorageKey = (profileId: string): string => (
  `${VITE_IDENTITY_RECORD_STORAGE_BASE_KEY}::${profileId}`
);

export const isPasswordlessNativeOnlyIdentity = (
  record?: Pick<ViteIdentityRecord, "encryptedPrivateKey"> | null,
): boolean => record?.encryptedPrivateKey === PASSWORDLESS_NATIVE_ONLY_SENTINEL;

/** True when encryptedPrivateKey is a JSON identity envelope (not the passwordless sentinel). */
export const isPassphraseIdentityMaterial = (
  record?: Pick<ViteIdentityRecord, "encryptedPrivateKey"> | null,
): boolean => {
  const raw = record?.encryptedPrivateKey?.trim() ?? "";
  if (!raw || raw === PASSWORDLESS_NATIVE_ONLY_SENTINEL) {
    return false;
  }
  return raw.startsWith("{");
};

const PASSWORDLESS_UNLOCK_MESSAGE =
  "This profile has no passphrase unlock material. Restore with Continuity, or create a new account on this profile.";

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
  // PP1 — never mirror passwordless sentinel into AppData (would wipe Argon2 durable).
  if (!isPassphraseIdentityMaterial(record)) {
    return;
  }
  // PP1 — best-effort durable mirror (fire-and-forget for sync callers).
  void mirrorViteIdentityRecordDurable(profileId, record);
};

const writeLocalIdentityOnly = (
  profileId: string,
  record: ViteIdentityRecord,
): void => {
  if (typeof window === "undefined") {
    return;
  }
  window.localStorage.setItem(
    getViteIdentityRecordStorageKey(profileId),
    JSON.stringify({
      encryptedPrivateKey: record.encryptedPrivateKey,
      publicKeyHex: record.publicKeyHex,
      ...(record.username ? { username: record.username } : {}),
    }),
  );
};

/**
 * PP1 — hydrate from AppData sidecar into localStorage.
 * When preferPassphraseMaterial: overwrite `__obscur_native_only__` stubs with durable Argon2.
 * ≠ Continuity Pass invent.
 */
export const hydrateViteIdentityRecordFromDurable = async (
  profileId: string,
  options?: Readonly<{ preferPassphraseMaterial?: boolean }>,
): Promise<ViteIdentityRecord | null> => {
  const preferPassphrase = options?.preferPassphraseMaterial === true;
  const existing = readViteIdentityRecord(profileId);
  if (existing && (!preferPassphrase || isPassphraseIdentityMaterial(existing))) {
    return existing;
  }
  if (!preferPassphrase) {
    const migrated = migrateViteIdentityRecordToProfileIfMissing(profileId);
    if (migrated) {
      return migrated;
    }
  }
  const durable = await readViteIdentityRecordDurable(profileId);
  if (!durable.record) {
    return existing;
  }
  if (preferPassphrase && !isPassphraseIdentityMaterial(durable.record)) {
    return existing;
  }
  // Prefer durable passphrase material over localStorage passwordless stub.
  writeLocalIdentityOnly(profileId, durable.record);
  return {
    encryptedPrivateKey: durable.record.encryptedPrivateKey,
    publicKeyHex: durable.record.publicKeyHex,
    username: durable.record.username,
  };
};

/**
 * Remaster lab used profileId `lab` while native main window binds `default`.
 * Copy orphan identity into the active profile slot so Unlock is reachable.
 * ≠ invent Continuity / multi-profile Pass.
 */
export const migrateViteIdentityRecordToProfileIfMissing = (
  profileId: string,
  candidates: ReadonlyArray<string> = ["lab", "default"],
): ViteIdentityRecord | null => {
  const active = profileId.trim() || "default";
  const existing = readViteIdentityRecord(active);
  if (existing) {
    return existing;
  }
  for (const candidate of candidates) {
    const id = candidate.trim();
    if (!id || id === active) {
      continue;
    }
    const record = readViteIdentityRecord(id);
    if (!record) {
      continue;
    }
    writeViteIdentityRecord(active, record);
    return record;
  }
  return null;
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
  const previous = readViteIdentityRecord(params.profileId);
  // AI1 — one account per profile window. Recreate on a occupied slot is refused;
  // open a fresh profile window (or delete the prior account) first.
  if (previous?.publicKeyHex?.trim()) {
    throw new Error(
      "This profile window already has an account. Open a new profile window to create another · Soft L3 invent not claimed",
    );
  }
  const privateKeyHex = generatePrivateKeyHex();
  const publicKeyHex = derivePublicKeyHex(privateKeyHex);
  const encryptedPrivateKey = await encryptPrivateKeyHex({
    privateKeyHex,
    passphrase: passphrase as Passphrase,
  });
  // AS2 / PP2 — wipe orphan CRM/chat residue that may linger on an empty slot.
  // Stale A↔B edges otherwise haunt the new account as placeholders.
  await clearAccountSpineCrmOnIdentityRecreate({
    profileId: params.profileId,
    previousPublicKeyHex: null,
    nextPublicKeyHex: publicKeyHex,
  });
  const record: ViteIdentityRecord = {
    encryptedPrivateKey,
    publicKeyHex,
    username: params.username?.trim() || undefined,
  };
  if (typeof window !== "undefined") {
    window.localStorage.setItem(
      getViteIdentityRecordStorageKey(params.profileId),
      JSON.stringify(record),
    );
  }
  const durable = await mirrorViteIdentityRecordDurable(params.profileId, record);
  // PP1 — on Tauri, refuse volatile-only create (localStorage alone is data-loss risk).
  if (isDesktopUiTauriShell() && !durable.durable) {
    throw new Error(
      `Durable identity write failed (${durable.reason ?? "unknown"}) · account not ready · Continuity Pass not claimed`,
    );
  }
  // AS1 — Plane A face bind (settings residue ↔ durable pubkey).
  bindAccountSpineIdentityFace({
    profileId: params.profileId,
    publicKeyHex: publicKeyHex,
  });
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
      let record = readIdentity(request.profileId);
      if (!record || !isPassphraseIdentityMaterial(record)) {
        const hydrated = await hydrateViteIdentityRecordFromDurable(
          request.profileId,
          { preferPassphraseMaterial: true },
        );
        if (hydrated) {
          record = hydrated;
        }
      }
      if (!record) {
        throw new Error("No device password unlock material for profile");
      }
      if (!isPassphraseIdentityMaterial(record)) {
        throw new Error(PASSWORDLESS_UNLOCK_MESSAGE);
      }
      const expected = request.expectedPublicKeyHex.trim();
      // Stale expected (e.g. passwordless stub pubkey) must not block Argon2 unlock
      // after durable/localStorage repair replaced the envelope.
      if (
        expected
        && record.publicKeyHex.toLowerCase() !== expected.toLowerCase()
        && !isPassphraseIdentityMaterial(record)
      ) {
        throw new Error("Identity does not match stored identity");
      }
      try {
        const privateKeyHex = await decryptPrivateKeyHex({
          payload: record.encryptedPrivateKey,
          passphrase: request.passphrase,
        });
        const derived = derivePublicKeyHex(privateKeyHex);
        if (derived.toLowerCase() !== record.publicKeyHex.toLowerCase()) {
          throw new Error("Incorrect password");
        }
        // Remaster Obscur-Nostr needs session sk for relay sign · memory only · cleared on lock.
        const { setSessionSigningKey } = await import("./session-signing-key");
        setSessionSigningKey(request.profileId, privateKeyHex);
      } catch (error) {
        const message = error instanceof Error ? error.message : String(error);
        if (
          /Unexpected token|is not valid JSON|__obscur_native/i.test(message)
        ) {
          throw new Error(PASSWORDLESS_UNLOCK_MESSAGE);
        }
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
      // K40 — bind product-plane lease after storage unlock (unblocks sendDm).
      await maybeBindKernelSessionLease({
        profileId: request.profileId,
        publicKeyHex: record.publicKeyHex,
      });
      return {
        profileId: request.profileId,
        publicKeyHex: record.publicKeyHex as PublicKeyHex,
        staySignedInApplied: request.staySignedIn !== false,
      };
    },
    unlockWithPrivateKey: async () => {
      throw new Error("Unsupported: Vite native door is passphrase unlock only");
    },
    revokeDeviceUnlockMaterial: async () => undefined,
  };
};
