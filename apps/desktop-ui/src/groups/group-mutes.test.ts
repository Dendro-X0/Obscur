import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  clearAllMutedGroups,
  getGroupMutesStorageKey,
  isGroupMuted,
  listMutedGroups,
  setGroupMuted,
} from "./group-mutes";

describe("group-mutes (R63)", () => {
  const profileId = "p-group-mute";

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
    window.localStorage.removeItem(getGroupMutesStorageKey(profileId));
  });

  it("mutes and lists rooms", () => {
    expect(listMutedGroups(profileId)).toEqual([]);
    setGroupMuted(profileId, "room-a", true);
    expect(isGroupMuted(profileId, "room-a")).toBe(true);
    expect(listMutedGroups(profileId)).toEqual(["room-a"]);
  });

  it("unmutes a room", () => {
    setGroupMuted(profileId, "room-a", true);
    setGroupMuted(profileId, "room-a", false);
    expect(isGroupMuted(profileId, "room-a")).toBe(false);
    expect(listMutedGroups(profileId)).toEqual([]);
  });

  it("clears all mutes (R96)", () => {
    setGroupMuted(profileId, "room-a", true);
    setGroupMuted(profileId, "room-b", true);
    expect(clearAllMutedGroups(profileId)).toEqual([]);
    expect(listMutedGroups(profileId)).toEqual([]);
  });
});
