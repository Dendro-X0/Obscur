/**
 * AuthDoor shell-ready lease (sessionStorage).
 * Survives Vite refresh within the tab · never stores passphrase · ≠ Continuity Pass invent.
 */

import type { PublicKeyHex } from "@dweb/crypto/public-key-hex";

export const AUTH_DOOR_SHELL_LEASE_STORAGE_PREFIX = "obscur.auth-door.shell-lease.v1";

export type AuthDoorShellLease = Readonly<{
  profileId: string;
  publicKeyHex: PublicKeyHex;
  devicePasswordBindPending: boolean;
}>;

export const getAuthDoorShellLeaseStorageKey = (profileId: string): string => (
  `${AUTH_DOOR_SHELL_LEASE_STORAGE_PREFIX}::${profileId.trim() || "default"}`
);

const isRecord = (value: unknown): value is Record<string, unknown> => (
  typeof value === "object" && value !== null && !Array.isArray(value)
);

export const parseAuthDoorShellLease = (value: unknown): AuthDoorShellLease | null => {
  if (!isRecord(value)) {
    return null;
  }
  const profileId = typeof value.profileId === "string" ? value.profileId.trim() : "";
  const publicKeyHex = typeof value.publicKeyHex === "string" ? value.publicKeyHex.trim() : "";
  if (!profileId || !publicKeyHex) {
    return null;
  }
  return {
    profileId,
    publicKeyHex: publicKeyHex as PublicKeyHex,
    devicePasswordBindPending: value.devicePasswordBindPending === true,
  };
};

export const readAuthDoorShellLease = (profileId: string): AuthDoorShellLease | null => {
  if (typeof sessionStorage === "undefined") {
    return null;
  }
  try {
    const raw = sessionStorage.getItem(getAuthDoorShellLeaseStorageKey(profileId));
    if (!raw) {
      return null;
    }
    return parseAuthDoorShellLease(JSON.parse(raw));
  } catch {
    return null;
  }
};

export const writeAuthDoorShellLease = (lease: AuthDoorShellLease): void => {
  if (typeof sessionStorage === "undefined") {
    return;
  }
  const next: AuthDoorShellLease = {
    profileId: lease.profileId.trim() || "default",
    publicKeyHex: lease.publicKeyHex.trim() as PublicKeyHex,
    devicePasswordBindPending: lease.devicePasswordBindPending === true,
  };
  if (!next.publicKeyHex) {
    return;
  }
  try {
    sessionStorage.setItem(
      getAuthDoorShellLeaseStorageKey(next.profileId),
      JSON.stringify(next),
    );
  } catch {
    // best-effort only
  }
};

export const clearAuthDoorShellLease = (profileId: string): void => {
  if (typeof sessionStorage === "undefined") {
    return;
  }
  try {
    sessionStorage.removeItem(getAuthDoorShellLeaseStorageKey(profileId));
  } catch {
    // best-effort only
  }
};

/** Resume unlocked shell UI when lease matches this profile + expected pubkey. */
export const matchAuthDoorShellLease = (params: Readonly<{
  profileId: string;
  expectedPublicKeyHex: string;
}>): AuthDoorShellLease | null => {
  const lease = readAuthDoorShellLease(params.profileId);
  if (!lease) {
    return null;
  }
  const expected = params.expectedPublicKeyHex.trim();
  if (expected && lease.publicKeyHex !== expected) {
    clearAuthDoorShellLease(params.profileId);
    return null;
  }
  if (lease.profileId !== (params.profileId.trim() || "default")) {
    return null;
  }
  return lease;
};
