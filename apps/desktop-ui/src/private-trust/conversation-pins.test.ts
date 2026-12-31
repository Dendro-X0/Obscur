import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  clearAllPinnedConversations,
  getConversationPinsStorageKey,
  isConversationPinned,
  listPinnedConversations,
  setConversationPinned,
} from "./conversation-pins";

describe("conversation-pins (R58)", () => {
  const profileId = "p-pins";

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
    window.localStorage.removeItem(getConversationPinsStorageKey(profileId));
  });

  it("pins and lists conversations", () => {
    expect(listPinnedConversations(profileId)).toEqual([]);
    setConversationPinned(profileId, "PeerA", true);
    expect(isConversationPinned(profileId, "peera")).toBe(true);
    expect(listPinnedConversations(profileId)).toEqual(["peera"]);
  });

  it("unpins without Soft L3 / Continuity invent", () => {
    setConversationPinned(profileId, "peer-b", true);
    setConversationPinned(profileId, "peer-b", false);
    expect(isConversationPinned(profileId, "peer-b")).toBe(false);
    expect(listPinnedConversations(profileId)).toEqual([]);
  });

  it("clears all pins (R97)", () => {
    setConversationPinned(profileId, "peer-a", true);
    setConversationPinned(profileId, "peer-b", true);
    expect(clearAllPinnedConversations(profileId)).toEqual([]);
    expect(listPinnedConversations(profileId)).toEqual([]);
  });
});
