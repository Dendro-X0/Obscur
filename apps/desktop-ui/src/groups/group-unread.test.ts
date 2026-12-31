import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  clearAllUnreadGroups,
  getGroupUnreadStorageKey,
  isGroupUnread,
  listUnreadGroups,
  setGroupUnread,
} from "./group-unread";

describe("group-unread (R68)", () => {
  const profileId = "p-group-unread";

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
    window.localStorage.removeItem(getGroupUnreadStorageKey(profileId));
  });

  it("marks unread and lists rooms", () => {
    expect(listUnreadGroups(profileId)).toEqual([]);
    setGroupUnread(profileId, "room-a", true);
    expect(isGroupUnread(profileId, "room-a")).toBe(true);
    expect(listUnreadGroups(profileId)).toEqual(["room-a"]);
  });

  it("clears unread", () => {
    setGroupUnread(profileId, "room-a", true);
    setGroupUnread(profileId, "room-a", false);
    expect(isGroupUnread(profileId, "room-a")).toBe(false);
    expect(listUnreadGroups(profileId)).toEqual([]);
  });

  it("clears all unread (R82)", () => {
    setGroupUnread(profileId, "room-a", true);
    setGroupUnread(profileId, "room-b", true);
    expect(clearAllUnreadGroups(profileId)).toEqual([]);
    expect(listUnreadGroups(profileId)).toEqual([]);
  });
});
