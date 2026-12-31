import { afterEach, describe, expect, it } from "vitest";
import {
  lookupFriendCodeDeviceClaim,
  publishFriendCodeDeviceClaim,
  resetFriendCodeDeviceClaimsForTests,
  startFriendCodeDeviceClaimBus,
} from "./friend-code-device-claims";

const PUBKEY_A = "aa".repeat(32);
const PUBKEY_B = "bb".repeat(32);

describe("friend-code-device-claims", () => {
  afterEach(() => {
    resetFriendCodeDeviceClaimsForTests();
  });

  it("publishes and looks up claims", () => {
    expect(publishFriendCodeDeviceClaim({
      profileId: "profile-2",
      friendCode: "OBSCUR-9BKUZB",
      pubkey: PUBKEY_B,
      displayName: "ZB",
    })?.pubkey).toBe(PUBKEY_B);
    expect(lookupFriendCodeDeviceClaim("obscur-9bkuzb")).toEqual(
      expect.objectContaining({
        profileId: "profile-2",
        friendCode: "OBSCUR-9BKUZB",
        pubkey: PUBKEY_B,
        displayName: "ZB",
      }),
    );
  });

  it("request/response syncs peer claims over event bus", async () => {
    const emitted: string[] = [];
    const listeners = new Set<(payload: unknown) => void>();
    const eventApi = {
      emit: async (_event: string, payload?: unknown) => {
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
    };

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

    resetFriendCodeDeviceClaimsForTests();
    // Simulate peer window receiving A's claim after request cycle.
    publishFriendCodeDeviceClaim({
      profileId: "profile-2",
      friendCode: "OBSCUR-9BKUZB",
      pubkey: PUBKEY_B,
    });
    const stopB = startFriendCodeDeviceClaimBus({
      forceEnable: true,
      eventApi,
      readSelfClaim: () => ({
        profileId: "profile-2",
        friendCode: "OBSCUR-9BKUZB",
        pubkey: PUBKEY_B,
        updatedAtUnixMs: Date.now(),
      }),
    });
    await Promise.resolve();
    await Promise.resolve();

    expect(lookupFriendCodeDeviceClaim("OBSCUR-9BKUZB")?.pubkey).toBe(PUBKEY_B);
    expect(emitted.some((row) => row.includes("OBSCUR-9BKUZB"))).toBe(true);
    stopA();
    stopB();
  });
});
