import { afterEach, describe, expect, it, vi } from "vitest";
import {
  clearPreferredDialType,
  getPreferredDialTypeStorageKey,
  nextPreferredDialType,
  readPreferredDialType,
  writePreferredDialType,
} from "./preferred-dial-type";

describe("preferred-dial-type R125 / R164", () => {
  const profileId = "profile-r125";
  const store = new Map<string, string>();

  afterEach(() => {
    store.clear();
    vi.unstubAllGlobals();
  });

  it("cycles and persists preferred dial", () => {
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
    });
    expect(readPreferredDialType(profileId)).toBe("voice");
    expect(writePreferredDialType(profileId, "video")).toBe("video");
    expect(readPreferredDialType(profileId)).toBe("video");
    expect(store.get(getPreferredDialTypeStorageKey(profileId))).toBe("video");
    expect(nextPreferredDialType("video")).toBe("voice");
  });

  it("clears preferred dial residue to voice default", () => {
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
    });
    writePreferredDialType(profileId, "video");
    expect(clearPreferredDialType(profileId)).toBe("voice");
    expect(store.has(getPreferredDialTypeStorageKey(profileId))).toBe(false);
    expect(readPreferredDialType(profileId)).toBe("voice");
  });
});
