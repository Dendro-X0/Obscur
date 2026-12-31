/**
 * AS4b — Plane A account-state sync ports (live remaster implement).
 * Relays / private home / device mirror carry **account-state** — not chat Pass.
 * Named remote sync Pass · ≠ Continuity Pass · ≠ Soft L3 · ≠ gaClaimable.
 */

export type AccountSpineSyncCarrierKind =
  | "lab_memory"
  | "local_device_mirror"
  | "private_home_sealed"
  | "decentralized_relay_account_state";

export type AccountSpineSyncPublishRequest = Readonly<{
  continuityPassphrase: string;
  devicePassphrase?: string;
  /** Preferred carrier · vite may also write local mirror. */
  carrier?: AccountSpineSyncCarrierKind;
}>;

export type AccountSpineSyncRestoreRequest = Readonly<{
  continuityPassphrase: string;
  devicePassphrase?: string;
  carrier?: AccountSpineSyncCarrierKind;
  publicKeyHexHint?: string;
}>;

export type AccountSpineSyncResult = Readonly<{
  ok: boolean;
  carrier: AccountSpineSyncCarrierKind;
  honesty: string;
  /** Follows ACCOUNT_SPINE_SYNC_AS4_CLAIMABLE (named remote sync Pass). */
  claimable: boolean;
  eventId?: string;
  homeBackupId?: string;
  successCount?: number;
  totalRelays?: number;
  reasonCode?: string;
  error?: string;
}>;

export type AccountSpineSyncPorts = Readonly<{
  getHonesty: () => string;
  getLastResult: () => AccountSpineSyncResult | null;
  publishAccountState: (
    request: AccountSpineSyncPublishRequest,
  ) => Promise<AccountSpineSyncResult>;
  restoreAccountState: (
    request: AccountSpineSyncRestoreRequest,
  ) => Promise<AccountSpineSyncResult>;
}>;
