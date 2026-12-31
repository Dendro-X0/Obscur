import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  clearAllStarredMessages,
  getMessageStarsStorageKey,
  isMessageStarred,
  listStarredMessages,
  setMessageStarred,
} from "./message-stars";

describe("message-stars (R75)", () => {
  const profileId = "p-stars";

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
    window.localStorage.removeItem(getMessageStarsStorageKey(profileId));
  });

  it("stars and lists messages", () => {
    expect(listStarredMessages(profileId)).toEqual([]);
    setMessageStarred(profileId, "m1", true);
    expect(isMessageStarred(profileId, "m1")).toBe(true);
    expect(listStarredMessages(profileId)).toEqual(["m1"]);
  });

  it("unstars a message", () => {
    setMessageStarred(profileId, "m1", true);
    setMessageStarred(profileId, "m1", false);
    expect(isMessageStarred(profileId, "m1")).toBe(false);
    expect(listStarredMessages(profileId)).toEqual([]);
  });

  it("clears all stars (R88)", () => {
    setMessageStarred(profileId, "m1", true);
    setMessageStarred(profileId, "m2", true);
    expect(clearAllStarredMessages(profileId)).toEqual([]);
    expect(listStarredMessages(profileId)).toEqual([]);
  });
});
