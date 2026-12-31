/** @vitest-environment jsdom */

import { afterEach, describe, expect, it } from "vitest";
import {
  AUTH_DOOR_SHELL_LEASE_STORAGE_PREFIX,
  clearAuthDoorShellLease,
  getAuthDoorShellLeaseStorageKey,
  matchAuthDoorShellLease,
  parseAuthDoorShellLease,
  readAuthDoorShellLease,
  writeAuthDoorShellLease,
} from "./auth-door-shell-lease";

afterEach(() => {
  clearAuthDoorShellLease("lab");
  clearAuthDoorShellLease("other");
});

describe("auth-door-shell-lease · refresh resume · ≠ passphrase store", () => {
  it("round-trips shell lease without inventing secrets", () => {
    writeAuthDoorShellLease({
      profileId: "lab",
      publicKeyHex: "aa".repeat(32) as never,
      devicePasswordBindPending: false,
    });
    const lease = readAuthDoorShellLease("lab");
    expect(lease?.profileId).toBe("lab");
    expect(lease?.publicKeyHex).toBe("aa".repeat(32));
    expect(lease?.devicePasswordBindPending).toBe(false);
    expect(getAuthDoorShellLeaseStorageKey("lab")).toContain(AUTH_DOOR_SHELL_LEASE_STORAGE_PREFIX);
    const raw = sessionStorage.getItem(getAuthDoorShellLeaseStorageKey("lab")) ?? "";
    expect(raw.toLowerCase()).not.toContain("passphrase");
    expect(raw.toLowerCase()).not.toContain("private");
  });

  it("match rejects pubkey mismatch and clears stale lease", () => {
    writeAuthDoorShellLease({
      profileId: "lab",
      publicKeyHex: "bb".repeat(32) as never,
      devicePasswordBindPending: false,
    });
    expect(matchAuthDoorShellLease({
      profileId: "lab",
      expectedPublicKeyHex: "cc".repeat(32),
    })).toBeNull();
    expect(readAuthDoorShellLease("lab")).toBeNull();
  });

  it("parse refuses empty / non-object payloads", () => {
    expect(parseAuthDoorShellLease(null)).toBeNull();
    expect(parseAuthDoorShellLease({})).toBeNull();
    expect(parseAuthDoorShellLease({
      profileId: "lab",
      publicKeyHex: "dd".repeat(32),
      devicePasswordBindPending: true,
    })?.devicePasswordBindPending).toBe(true);
  });
});
