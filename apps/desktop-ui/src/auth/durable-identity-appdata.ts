/**
 * PP1 — remaster durable identity sidecar under AppData.
 * Path: profiles/{profileId}/identity.record.json
 * ≠ Continuity Pass · ≠ Soft L3 invent · ≠ gaClaimable.
 */

import {
  createTauriAppDataFs,
  type AppDataFsPort,
} from "../quarantine/appdata-fs";

export const PP1_DURABLE_IDENTITY = true as const;
export const PP1_PASS_INVENT = false as const;
export const PP1_CONTINUITY_PASS_INVENT = false as const;
export const PP1_SOFT_L3_INVENT = false as const;
export const PP1_GA_CLAIMABLE_INVENT = false as const;
export const PP1_STAMP = "pp1" as const;

export const PP1_NAMED_ASK = "PP1" as const;
export const PP1_PROOF_GATE = "verify:pp1-durable-identity" as const;
export const PP1_OWNER =
  "apps/desktop-ui/src/auth/durable-identity-appdata.ts" as const;

/** Same shape as ViteIdentityRecord — kept local to avoid circular imports. */
export type DurableIdentityRecord = Readonly<{
  encryptedPrivateKey: string;
  publicKeyHex: string;
  username?: string;
}>;

export const durableIdentityRelativePath = (profileId: string): string => {
  const id = profileId.trim() || "default";
  return `profiles/${id}/identity.record.json`;
};

export type DurableIdentityWriteResult = Readonly<{
  durable: boolean;
  path: string;
  reason?: string;
}>;

export type DurableIdentityReadResult = Readonly<{
  record: DurableIdentityRecord | null;
  durableHit: boolean;
  path: string;
}>;

const isRecord = (value: unknown): value is Record<string, unknown> => (
  typeof value === "object" && value !== null
);

export const parseDurableIdentityRecord = (
  value: unknown,
): DurableIdentityRecord | null => {
  if (!isRecord(value)) {
    return null;
  }
  if (
    typeof value.encryptedPrivateKey !== "string"
    || typeof value.publicKeyHex !== "string"
  ) {
    return null;
  }
  return {
    encryptedPrivateKey: value.encryptedPrivateKey,
    publicKeyHex: value.publicKeyHex,
    username: typeof value.username === "string" ? value.username : undefined,
  };
};

const defaultFs = (): AppDataFsPort => createTauriAppDataFs();

const isPassphraseEnvelope = (encryptedPrivateKey: string): boolean => {
  const raw = encryptedPrivateKey.trim();
  return raw.startsWith("{") && raw !== "__obscur_native_only__";
};

/** Mirror encrypted identity into AppData. No-op when Tauri FS unsupported. */
export const mirrorViteIdentityRecordDurable = async (
  profileId: string,
  record: DurableIdentityRecord,
  fs: AppDataFsPort = defaultFs(),
): Promise<DurableIdentityWriteResult> => {
  const path = durableIdentityRelativePath(profileId);
  if (!fs.isSupported()) {
    return {
      durable: false,
      path,
      reason: "appdata_fs_unsupported",
    };
  }
  // Never clobber AppData with passwordless / non-envelope junk.
  if (!isPassphraseEnvelope(record.encryptedPrivateKey)) {
    return {
      durable: false,
      path,
      reason: "refuse_non_passphrase_mirror",
    };
  }
  const dir = `profiles/${(profileId.trim() || "default")}`;
  const ensured = await fs.ensureDirectory(dir);
  if (!ensured) {
    return {
      durable: false,
      path,
      reason: "ensure_directory_failed",
    };
  }
  const payload = JSON.stringify({
    encryptedPrivateKey: record.encryptedPrivateKey,
    publicKeyHex: record.publicKeyHex,
    ...(record.username ? { username: record.username } : {}),
    pp1: PP1_STAMP,
  });
  const ok = await fs.writeText(path, payload);
  if (!ok) {
    return {
      durable: false,
      path,
      reason: "write_failed",
    };
  }
  return { durable: true, path };
};

/** Read AppData sidecar · does not invent Continuity Pass. */
export const readViteIdentityRecordDurable = async (
  profileId: string,
  fs: AppDataFsPort = defaultFs(),
): Promise<DurableIdentityReadResult> => {
  const path = durableIdentityRelativePath(profileId);
  if (!fs.isSupported()) {
    return { record: null, durableHit: false, path };
  }
  const raw = await fs.readText(path);
  if (!raw) {
    return { record: null, durableHit: false, path };
  }
  try {
    const parsed = parseDurableIdentityRecord(JSON.parse(raw));
    if (!parsed) {
      return { record: null, durableHit: false, path };
    }
    return { record: parsed, durableHit: true, path };
  } catch {
    return { record: null, durableHit: false, path };
  }
};

export type DurableIdentityPurgeResult = Readonly<{
  path: string;
  removed: boolean;
  reason?: string;
}>;

/** AI1 / PP1 — drop AppData identity sidecar so a recycled slot cannot revive the prior key. */
export const purgeViteIdentityRecordDurable = async (
  profileId: string,
  fs: AppDataFsPort = defaultFs(),
): Promise<DurableIdentityPurgeResult> => {
  const path = durableIdentityRelativePath(profileId);
  if (!fs.isSupported()) {
    return { path, removed: false, reason: "appdata_fs_unsupported" };
  }
  const ok = await fs.removeRelative(path);
  return ok
    ? { path, removed: true }
    : { path, removed: false, reason: "remove_failed" };
};
