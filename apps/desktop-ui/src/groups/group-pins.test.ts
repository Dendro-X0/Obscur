import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  clearAllPinnedGroups,
  getGroupPinsStorageKey,
  isGroupPinned,
  listPinnedGroups,
  setGroupPinned,
} from "./group-pins";

describe("group-pins (R60)", () => {
  const profileId = "p-group-pin";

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
    });
    window.localStorage.removeItem(getGroupPinsStorageKey(profileId));
  });

  it("pins and lists rooms", () => {
    expect(listPinnedGroups(profileId)).toEqual([]);
    setGroupPinned(profileId, "room-a", true);
    expect(isGroupPinned(profileId, "room-a")).toBe(true);
    expect(listPinnedGroups(profileId)).toEqual(["room-a"]);
  });

  it("unpins a room", () => {
    setGroupPinned(profileId, "room-a", true);
    setGroupPinned(profileId, "room-a", false);
    expect(isGroupPinned(profileId, "room-a")).toBe(false);
    expect(listPinnedGroups(profileId)).toEqual([]);
  });

  it("clears all pins (R97)", () => {
    setGroupPinned(profileId, "room-a", true);
    setGroupPinned(profileId, "room-b", true);
    expect(clearAllPinnedGroups(profileId)).toEqual([]);
    expect(listPinnedGroups(profileId)).toEqual([]);
  });
});
