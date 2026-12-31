import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  checkLocalFriendCodeUniqueness,
  generateUniqueLocalFriendCode,
  listLocalFriendCodeClaims,
} from "./friend-code-uniqueness";
import { getViteSettingsResidueStorageKey } from "./vite-settings-residue";

describe("friend-code-uniqueness (on-device)", () => {
  beforeEach(() => {
    const store = new Map<string, string>();
    vi.stubGlobal("window", {
      localStorage: {
        get length() {
          return store.size;
        },
        key: (index: number) => Array.from(store.keys())[index] ?? null,
        getItem: (key: string) => store.get(key) ?? null,
        setItem: (key: string, value: string) => {
          store.set(key, value);
        },
        removeItem: (key: string) => {
          store.delete(key);
        },
      },
    });
  });

  it("flags codes claimed by another hard profile", () => {
    window.localStorage.setItem(
      getViteSettingsResidueStorageKey("default"),
      JSON.stringify({
        displayName: "A",
        username: "",
        avatarUrl: "",
        friendCode: "OBSCUR-PL5TKJ",
        relayList: [],
        privacySettings: {},
        uiSettings: {},
      }),
    );
    window.localStorage.setItem(
      getViteSettingsResidueStorageKey("profile-2"),
      JSON.stringify({
        displayName: "B",
        username: "",
        avatarUrl: "",
        friendCode: "OBSCUR-AAAAAA",
        relayList: [],
        privacySettings: {},
        uiSettings: {},
      }),
    );

    expect(listLocalFriendCodeClaims()).toHaveLength(2);
    expect(checkLocalFriendCodeUniqueness({
      profileId: "profile-2",
      friendCode: "OBSCUR-PL5TKJ",
    })).toEqual({ status: "duplicate", ownerProfileId: "default" });
    expect(checkLocalFriendCodeUniqueness({
      profileId: "default",
      friendCode: "OBSCUR-PL5TKJ",
    }).status).toBe("available");
  });

  it("Random skips duplicates on this device", () => {
    window.localStorage.setItem(
      getViteSettingsResidueStorageKey("default"),
      JSON.stringify({
        displayName: "",
        username: "",
        avatarUrl: "",
        friendCode: "OBSCUR-TAKEN1",
        relayList: [],
        privacySettings: {},
        uiSettings: {},
      }),
    );
    let n = 0;
    const code = generateUniqueLocalFriendCode({
      profileId: "profile-2",
      generate: () => {
        n += 1;
        return n === 1 ? "OBSCUR-TAKEN1" : "OBSCUR-FREE01";
      },
    });
    expect(code).toBe("OBSCUR-FREE01");
  });
});
