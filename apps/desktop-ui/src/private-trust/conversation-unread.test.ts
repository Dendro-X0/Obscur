import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  clearAllUnreadConversations,
  getConversationUnreadStorageKey,
  isConversationUnread,
  listUnreadConversations,
  setConversationUnread,
} from "./conversation-unread";

describe("conversation-unread (R67)", () => {
  const profileId = "p-unread";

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
    window.localStorage.removeItem(getConversationUnreadStorageKey(profileId));
  });

  it("marks unread and lists conversations", () => {
    expect(listUnreadConversations(profileId)).toEqual([]);
    setConversationUnread(profileId, "Peer-A", true);
    expect(isConversationUnread(profileId, "peer-a")).toBe(true);
    expect(listUnreadConversations(profileId)).toEqual(["peer-a"]);
  });

  it("clears unread", () => {
    setConversationUnread(profileId, "peer-a", true);
    setConversationUnread(profileId, "peer-a", false);
    expect(isConversationUnread(profileId, "peer-a")).toBe(false);
    expect(listUnreadConversations(profileId)).toEqual([]);
  });

  it("clears all unread (R82)", () => {
    setConversationUnread(profileId, "peer-a", true);
    setConversationUnread(profileId, "peer-b", true);
    expect(clearAllUnreadConversations(profileId)).toEqual([]);
    expect(listUnreadConversations(profileId)).toEqual([]);
  });
});
