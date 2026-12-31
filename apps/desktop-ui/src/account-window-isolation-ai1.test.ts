import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  ACCOUNT_WINDOW_ISOLATION_AI1,
  ACCOUNT_WINDOW_ISOLATION_AI1_CONTINUITY_PASS_INVENT,
  ACCOUNT_WINDOW_ISOLATION_AI1_GA_CLAIMABLE_INVENT,
  ACCOUNT_WINDOW_ISOLATION_AI1_MULTI_PROFILE_PASS_INVENT,
  ACCOUNT_WINDOW_ISOLATION_AI1_PASS_INVENT,
  ACCOUNT_WINDOW_ISOLATION_AI1_SOFT_L3_INVENT,
  ACCOUNT_WINDOW_ISOLATION_AI1_STAMP,
  deleteAccountAndProfileWindow,
  evaluateAccountWindowIsolationReadiness,
  isDefaultAccountProfileSlot,
  openFreshProfileWindowForAccount,
} from "./account-window-isolation-ai1";

describe("AI1 · account↔window 1:1 isolation", () => {
  beforeEach(() => {
    const store = new Map<string, string>();
    vi.stubGlobal("window", {
      localStorage: {
        getItem: (key: string) => store.get(key) ?? null,
        setItem: (key: string, value: string) => {
          store.set(key, value);
        },
        removeItem: (key: string) => {
          store.delete(key);
        },
      },
      sessionStorage: {
        getItem: () => null,
        setItem: () => undefined,
        removeItem: () => undefined,
      },
      dispatchEvent: vi.fn(() => true),
    });
  });

  it("pins invent false · readiness", () => {
    expect(ACCOUNT_WINDOW_ISOLATION_AI1).toBe(true);
    expect(ACCOUNT_WINDOW_ISOLATION_AI1_STAMP).toBe("ai1");
    expect(ACCOUNT_WINDOW_ISOLATION_AI1_PASS_INVENT).toBe(false);
    expect(ACCOUNT_WINDOW_ISOLATION_AI1_SOFT_L3_INVENT).toBe(false);
    expect(ACCOUNT_WINDOW_ISOLATION_AI1_CONTINUITY_PASS_INVENT).toBe(false);
    expect(ACCOUNT_WINDOW_ISOLATION_AI1_GA_CLAIMABLE_INVENT).toBe(false);
    expect(ACCOUNT_WINDOW_ISOLATION_AI1_MULTI_PROFILE_PASS_INVENT).toBe(false);
    expect(isDefaultAccountProfileSlot("default")).toBe(true);
    expect(isDefaultAccountProfileSlot("profile-2")).toBe(false);
    const ready = evaluateAccountWindowIsolationReadiness();
    expect(ready.oneToOne).toBe(true);
    expect(ready.softL3Invent).toBe(false);
  });

  it("deletes non-default account and removes profile window", async () => {
    const removeProfile = vi.fn(async () => ({
      currentWindow: {
        windowLabel: "main",
        profileId: "default",
        profileLabel: "Default",
        launchMode: "existing" as const,
      },
      profiles: [],
      windowBindings: [],
    }));
    const wipeLocalData = vi.fn(async () => ({
      profileId: "profile-2",
      rowsDeleted: 3,
      profileRowDeleted: true,
    }));

    const result = await deleteAccountAndProfileWindow({
      profileId: "profile-2",
      previousPublicKeyHex: "ab".repeat(32),
      profileWipePorts: { wipeLocalData },
      profilesStorePorts: { removeProfile },
      purgeDurable: async () => ({ removed: true }),
      clearResidue: async () => ({
        clearedKeys: 1,
        trustCrmCleared: true,
        nativeWipeAttempted: false,
        nativeWipeOk: false,
        previousPublicKeyHex: "ab".repeat(32),
        nextPublicKeyHex: "0".repeat(64),
      }),
    });

    expect(result.stamp).toBe("ai1");
    expect(result.profileWindowRemoved).toBe(true);
    expect(result.defaultSlotRecycled).toBe(false);
    expect(result.durablePurged).toBe(true);
    expect(result.nativeWipeOk).toBe(true);
    expect(removeProfile).toHaveBeenCalledWith("profile-2");
    expect(wipeLocalData).toHaveBeenCalledWith({ removeProfileRow: true });
  });

  it("recycles default slot without removeProfile", async () => {
    const removeProfile = vi.fn();
    const result = await deleteAccountAndProfileWindow({
      profileId: "default",
      previousPublicKeyHex: null,
      profilesStorePorts: { removeProfile },
      purgeDurable: async () => ({ removed: true }),
      clearResidue: async () => ({
        clearedKeys: 0,
        trustCrmCleared: true,
        nativeWipeAttempted: false,
        nativeWipeOk: false,
        previousPublicKeyHex: null,
        nextPublicKeyHex: "0".repeat(64),
      }),
    });
    expect(result.defaultSlotRecycled).toBe(true);
    expect(result.profileWindowRemoved).toBe(false);
    expect(removeProfile).not.toHaveBeenCalled();
  });

  it("opens a fresh profile window for the next account", async () => {
    const createProfile = vi.fn(async () => ({
      currentWindow: {
        windowLabel: "main",
        profileId: "default",
        profileLabel: "Default",
        launchMode: "existing" as const,
      },
      profiles: [
        {
          profileId: "default",
          label: "Default",
        },
        {
          profileId: "profile-9",
          label: "New account",
        },
      ],
      windowBindings: [],
    }));
    const openProfileWindow = vi.fn(async () => undefined);
    const getIsolationSnapshot = vi.fn(async () => ({
      currentWindow: {
        windowLabel: "main",
        profileId: "default",
        profileLabel: "Default",
        launchMode: "existing" as const,
      },
      profiles: [{ profileId: "default", label: "Default" }],
      windowBindings: [],
    }));

    const result = await openFreshProfileWindowForAccount({
      label: "New account",
      profilesStorePorts: {
        createProfile,
        openProfileWindow,
        getIsolationSnapshot,
      },
    });
    expect(result.profileId).toBe("profile-9");
    expect(result.opened).toBe(true);
    expect(openProfileWindow).toHaveBeenCalledWith("profile-9");
  });
});
