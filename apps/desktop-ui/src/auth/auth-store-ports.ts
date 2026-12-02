/**
 * K67/K70 — remaster auth store ports (shell boot · storage unlock/lock · keychain).
 * Shell commands only · ≠ engine_invoke auth · ≠ Soft L3 invent · ≠ Continuity invent · ≠ Tor Verified.
 * Pair with SessionStorePorts for full SHELL_AUTH_STORAGE_COMMANDS.
 */

export type AuthStoreBootPhase =
  | "pending"
  | "unlocked"
  | "locked"
  | "mismatch"
  | "error";

export type AuthStoreBootSnapshot = Readonly<{
  profileId: string;
  phase: AuthStoreBootPhase;
  storedPublicKeyHex: string | null;
  sessionPublicKeyHex: string | null;
  keychainPresent: boolean;
  restoreEligible: boolean;
  atUnixMs: number;
}>;

export type AuthStoreGetBootSnapshotParams = Readonly<{
  expectedPubkeyHex?: string;
  restoreEligible?: boolean;
}>;

export type AuthStorePorts = Readonly<{
  getBootSnapshot: (
    params?: AuthStoreGetBootSnapshotParams,
  ) => Promise<AuthStoreBootSnapshot>;
  /** Returns base64 write key when kernel returns one. */
  unlockWithPassphrase: (passphrase: string) => Promise<string>;
  /** K70 — unlock from base64 32-byte key material. */
  unlockWithKeyMaterial: (keyMaterialB64: string) => Promise<void>;
  /** K70 — restore PDK from OS keychain; returns write key b64 when present. */
  restoreKeychain: () => Promise<string | null>;
  lock: () => Promise<void>;
}>;
