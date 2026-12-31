import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  clearAllArchivedGroups,
  getGroupArchivesStorageKey,
  isGroupArchived,
  listArchivedGroups,
  setGroupArchived,
} from "./group-archives";

describe("group-archives (R69)", () => {
  const profileId = "p-group-archive";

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
    window.localStorage.removeItem(getGroupArchivesStorageKey(profileId));
  });

  it("archives and lists rooms", () => {
    expect(listArchivedGroups(profileId)).toEqual([]);
    setGroupArchived(profileId, "room-a", true);
    expect(isGroupArchived(profileId, "room-a")).toBe(true);
    expect(listArchivedGroups(profileId)).toEqual(["room-a"]);
  });

  it("unarchives a room", () => {
    setGroupArchived(profileId, "room-a", true);
    setGroupArchived(profileId, "room-a", false);
    expect(isGroupArchived(profileId, "room-a")).toBe(false);
    expect(listArchivedGroups(profileId)).toEqual([]);
  });

  it("clears all archives (R101)", () => {
    setGroupArchived(profileId, "room-a", true);
    setGroupArchived(profileId, "room-b", true);
    expect(clearAllArchivedGroups(profileId)).toEqual([]);
    expect(listArchivedGroups(profileId)).toEqual([]);
  });
});
