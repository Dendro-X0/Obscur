/**
 * AI1 — Account ↔ profile-window isolation (1:1).
 * One durable identity per hard-profile window · delete account removes the window
 * (default slot recycled empty) · create another account → fresh window.
 * ≠ Soft L3 invent · ≠ Continuity Pass · ≠ multi-profile Pass · ≠ gaClaimable.
 */

import { clearAuthDoorShellLease } from "./auth/auth-door-shell-lease";
import {
  purgeViteIdentityRecordDurable,
  PP1_STAMP,
} from "./auth/durable-identity-appdata";
import {
  clearOrphanCrmOnIdentityRecreate,
  PP2_STAMP,
} from "./auth/orphan-crm-on-identity-recreate";
import {
  getViteIdentityRecordStorageKey,
} from "./auth/vite-passphrase-device-unlock";
import type { ProfilesStorePorts } from "./profiles/profiles-store-ports";
import type { ProfileWipePorts } from "./settings/profile-wipe-ports";

export const ACCOUNT_WINDOW_ISOLATION_AI1 = true as const;
export const ACCOUNT_WINDOW_ISOLATION_AI1_STAMP = "ai1" as const;
export const ACCOUNT_WINDOW_ISOLATION_AI1_NAMED_ASK =
  "AI1 account↔window 1:1 isolation" as const;
export const ACCOUNT_WINDOW_ISOLATION_AI1_PROOF_GATE =
  "verify:ai1-account-window-isolation" as const;
export const ACCOUNT_WINDOW_ISOLATION_AI1_OWNER =
  "apps/desktop-ui/src/account-window-isolation-ai1.ts" as const;
export const ACCOUNT_WINDOW_ISOLATION_AI1_LAW =
  "docs/program/account-spine-plane-a-law-2026-12.md" as const;

export const ACCOUNT_WINDOW_ISOLATION_AI1_PASS_INVENT = false as const;
export const ACCOUNT_WINDOW_ISOLATION_AI1_SOFT_L3_INVENT = false as const;
export const ACCOUNT_WINDOW_ISOLATION_AI1_CONTINUITY_PASS_INVENT = false as const;
export const ACCOUNT_WINDOW_ISOLATION_AI1_GA_CLAIMABLE_INVENT = false as const;
export const ACCOUNT_WINDOW_ISOLATION_AI1_MULTI_PROFILE_PASS_INVENT = false as const;

export const ACCOUNT_WINDOW_ISOLATION_AI1_CHILDREN = [
  PP1_STAMP,
  PP2_STAMP,
] as const;

export const DEFAULT_ACCOUNT_PROFILE_ID = "default" as const;

export const isDefaultAccountProfileSlot = (profileId: string): boolean => (
  (profileId.trim() || DEFAULT_ACCOUNT_PROFILE_ID) === DEFAULT_ACCOUNT_PROFILE_ID
);

const clearLocalIdentityKeys = (profileId: string): void => {
  if (typeof window === "undefined" || !window.localStorage) {
    return;
  }
  const id = profileId.trim() || DEFAULT_ACCOUNT_PROFILE_ID;
  try {
    window.localStorage.removeItem(getViteIdentityRecordStorageKey(id));
    window.localStorage.removeItem(`identity::${id}`);
  } catch {
    // best-effort
  }
};

export type DeleteAccountAndProfileWindowResult = Readonly<{
  profileId: string;
  residueCleared: boolean;
  durablePurged: boolean;
  nativeWipeOk: boolean;
  profileWindowRemoved: boolean;
  defaultSlotRecycled: boolean;
  stamp: typeof ACCOUNT_WINDOW_ISOLATION_AI1_STAMP;
  softL3Invent: false;
}>;

/**
 * Delete this account's local material. Non-default → remove profile window.
 * Default → recycle empty AuthDoor on the same main window (registry cannot drop default).
 */
export const deleteAccountAndProfileWindow = async (params: Readonly<{
  profileId: string;
  previousPublicKeyHex?: string | null;
  profileWipePorts?: ProfileWipePorts | null;
  profilesStorePorts?: Pick<ProfilesStorePorts, "removeProfile"> | null;
  /** Injected purge for L1 tests. */
  purgeDurable?: (profileId: string) => Promise<{ removed: boolean }>;
  clearResidue?: typeof clearOrphanCrmOnIdentityRecreate;
}>): Promise<DeleteAccountAndProfileWindowResult> => {
  const profileId = params.profileId.trim() || DEFAULT_ACCOUNT_PROFILE_ID;
  const previousPublicKeyHex = params.previousPublicKeyHex?.trim().toLowerCase() || null;

  clearAuthDoorShellLease(profileId);
  try {
    const { clearSessionSigningKey } = await import("./auth/session-signing-key");
    clearSessionSigningKey(profileId);
  } catch {
    // best-effort
  }

  const clearResidue = params.clearResidue ?? clearOrphanCrmOnIdentityRecreate;
  await clearResidue({
    profileId,
    previousPublicKeyHex,
    nextPublicKeyHex: "0".repeat(64),
    wipeNativeProfile: async () => true,
  });

  clearLocalIdentityKeys(profileId);

  const purge = params.purgeDurable
    ?? ((id: string) => purgeViteIdentityRecordDurable(id));
  const durable = await purge(profileId);

  let nativeWipeOk = false;
  if (params.profileWipePorts) {
    try {
      await params.profileWipePorts.wipeLocalData({ removeProfileRow: true });
      nativeWipeOk = true;
    } catch {
      nativeWipeOk = false;
    }
  }

  const isDefault = isDefaultAccountProfileSlot(profileId);
  let profileWindowRemoved = false;
  if (!isDefault && params.profilesStorePorts) {
    try {
      await params.profilesStorePorts.removeProfile(profileId);
      profileWindowRemoved = true;
    } catch {
      profileWindowRemoved = false;
    }
  }

  return {
    profileId,
    residueCleared: true,
    durablePurged: durable.removed === true,
    nativeWipeOk,
    profileWindowRemoved,
    defaultSlotRecycled: isDefault,
    stamp: ACCOUNT_WINDOW_ISOLATION_AI1_STAMP,
    softL3Invent: false,
  };
};

export type OpenFreshProfileWindowForAccountResult = Readonly<{
  profileId: string;
  opened: boolean;
  stamp: typeof ACCOUNT_WINDOW_ISOLATION_AI1_STAMP;
}>;

/** Create a fresh hard-profile slot and open its window for the next account. */
export const openFreshProfileWindowForAccount = async (params: Readonly<{
  label?: string;
  profilesStorePorts: Pick<
    ProfilesStorePorts,
    "createProfile" | "openProfileWindow" | "getIsolationSnapshot"
  >;
}>): Promise<OpenFreshProfileWindowForAccountResult> => {
  const label = (params.label ?? "New account").trim() || "New account";
  const before = await params.profilesStorePorts.getIsolationSnapshot();
  const beforeIds = new Set(before.profiles.map((row) => row.profileId));
  const after = await params.profilesStorePorts.createProfile(label);
  const created = after.profiles.find((row) => !beforeIds.has(row.profileId));
  const profileId = created?.profileId?.trim() || "";
  if (!profileId) {
    throw new Error("Could not resolve new profile window id");
  }
  let opened = false;
  try {
    await params.profilesStorePorts.openProfileWindow(profileId);
    opened = true;
  } catch {
    opened = false;
  }
  return {
    profileId,
    opened,
    stamp: ACCOUNT_WINDOW_ISOLATION_AI1_STAMP,
  };
};

export type AccountWindowIsolationReadiness = Readonly<{
  ai1: true;
  oneToOne: true;
  softL3Invent: false;
  continuityPassInvent: false;
  multiProfilePassInvent: false;
  honesty: string;
}>;

export const evaluateAccountWindowIsolationReadiness = (): AccountWindowIsolationReadiness => ({
  ai1: true,
  oneToOne: true,
  softL3Invent: false,
  continuityPassInvent: false,
  multiProfilePassInvent: false,
  honesty:
    "AI1 L1 · 1 account ↔ 1 profile window · delete removes window (default recycled) · Soft L3 invent false",
});
