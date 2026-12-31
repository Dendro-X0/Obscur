/**
 * Native dual_profile Gate B — friend-code device-claim bus (headless).
 * Proves peer A announce → peer B lookup via Tauri-shaped emit/listen.
 * Soft L3 invent false · Continuity/Tor invent false · gaClaimable false.
 */
import { afterEach, describe, expect, it } from "vitest";
import { resolveDiscoveryPeopleQuery } from "../discovery/discovery-people-resolve";
import {
  FRIEND_CODE_DEVICE_CLAIMS_EVENT,
  lookupFriendCodeDeviceClaim,
  publishFriendCodeDeviceClaim,
  resetFriendCodeDeviceClaimsForTests,
  startFriendCodeDeviceClaimBus,
} from "./friend-code-device-claims";

const PUBKEY_A = "aa".repeat(32);
const PUBKEY_B = "bb".repeat(32);

class MemoryStorage implements Storage {
  private readonly map = new Map<string, string>();
  get length() {
    return this.map.size;
  }
  clear() {
    this.map.clear();
  }
  getItem(key: string) {
    return this.map.has(key) ? this.map.get(key)! : null;
  }
  key(index: number) {
    return [...this.map.keys()][index] ?? null;
  }
  removeItem(key: string) {
    this.map.delete(key);
  }
  setItem(key: string, value: string) {
    this.map.set(key, value);
  }
}

function makeSharedEventBus() {
  const listeners = new Set<(payload: unknown) => void>();
  const emitted: string[] = [];
  return {
    emitted,
    eventApi: {
      emit: async (event: string, payload?: unknown) => {
        expect(event).toBe(FRIEND_CODE_DEVICE_CLAIMS_EVENT);
        emitted.push(String(payload ?? ""));
        for (const listener of [...listeners]) {
          listener(payload);
        }
      },
      listen: async (
        _event: string,
        handler: (event: { payload: unknown }) => void,
      ) => {
        const wrap = (payload: unknown) => handler({ payload });
        listeners.add(wrap);
        return () => {
          listeners.delete(wrap);
        };
      },
    },
  };
}

describe("friend-code-device-claims native dual bus (HLV Gate B)", () => {
  afterEach(() => {
    resetFriendCodeDeviceClaimsForTests();
  });

  it("A announces claim · B Discovery resolves without Soft attach", async () => {
    const { eventApi, emitted } = makeSharedEventBus();
    const storageB = new MemoryStorage();

    const stopA = startFriendCodeDeviceClaimBus({
      forceEnable: true,
      eventApi,
      readSelfClaim: () => ({
        profileId: "default",
        friendCode: "OBSCUR-9VCU4Y",
        pubkey: PUBKEY_A,
        displayName: "Peer A",
        updatedAtUnixMs: Date.now(),
      }),
    });
    await Promise.resolve();
    await Promise.resolve();

    // Peer B window — empty partition storage; claim arrives only via bus.
    resetFriendCodeDeviceClaimsForTests(storageB);
    const stopB = startFriendCodeDeviceClaimBus({
      forceEnable: true,
      eventApi,
      readSelfClaim: () => ({
        profileId: "profile-2",
        friendCode: "OBSCUR-9BKUZB",
        pubkey: PUBKEY_B,
        displayName: "Peer B",
        updatedAtUnixMs: Date.now(),
      }),
    });
    await Promise.resolve();
    await Promise.resolve();

    // Explicit A→B claim publish (Share Me / Settings save path).
    publishFriendCodeDeviceClaim({
      profileId: "default",
      friendCode: "OBSCUR-9VCU4Y",
      pubkey: PUBKEY_A,
      displayName: "Peer A",
    });
    await Promise.resolve();

    expect(lookupFriendCodeDeviceClaim("OBSCUR-9VCU4Y")?.pubkey).toBe(PUBKEY_A);
    expect(emitted.some((row) => row.includes("OBSCUR-9VCU4Y"))).toBe(true);

    const resolved = resolveDiscoveryPeopleQuery("OBSCUR-9VCU4Y", storageB, {
      activeProfileId: "profile-2",
    });
    expect(resolved).toEqual({
      kind: "pubkey",
      pubkey: PUBKEY_A,
      via: "legacy_code",
      label: "Peer A",
    });

    stopA();
    stopB();
  });

  it("B claim resolves on A without shared localStorage", async () => {
    const { eventApi } = makeSharedEventBus();
    const storageA = new MemoryStorage();

    const stopA = startFriendCodeDeviceClaimBus({
      forceEnable: true,
      eventApi,
      readSelfClaim: () => ({
        profileId: "default",
        friendCode: "OBSCUR-9VCU4Y",
        pubkey: PUBKEY_A,
        updatedAtUnixMs: Date.now(),
      }),
    });
    await Promise.resolve();
    await Promise.resolve();

    resetFriendCodeDeviceClaimsForTests(storageA);
    publishFriendCodeDeviceClaim({
      profileId: "profile-2",
      friendCode: "OBSCUR-9BKUZB",
      pubkey: PUBKEY_B,
      displayName: "ZB Peer",
    });
    const stopB = startFriendCodeDeviceClaimBus({
      forceEnable: true,
      eventApi,
      readSelfClaim: () => ({
        profileId: "profile-2",
        friendCode: "OBSCUR-9BKUZB",
        pubkey: PUBKEY_B,
        displayName: "ZB Peer",
        updatedAtUnixMs: Date.now(),
      }),
    });
    await Promise.resolve();
    await Promise.resolve();

    expect(
      resolveDiscoveryPeopleQuery("OBSCUR-9BKUZB", storageA, {
        activeProfileId: "default",
      }),
    ).toEqual({
      kind: "pubkey",
      pubkey: PUBKEY_B,
      via: "legacy_code",
      label: "ZB Peer",
    });

    stopA();
    stopB();
  });
});
