import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  clearAllArchivedConversations,
  getConversationArchivesStorageKey,
  isConversationArchived,
  listArchivedConversations,
  setConversationArchived,
} from "./conversation-archives";

describe("conversation-archives (R64)", () => {
  const profileId = "p-archive";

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
    window.localStorage.removeItem(getConversationArchivesStorageKey(profileId));
  });

  it("archives and lists conversations", () => {
    expect(listArchivedConversations(profileId)).toEqual([]);
    setConversationArchived(profileId, "Peer-A", true);
    expect(isConversationArchived(profileId, "peer-a")).toBe(true);
    expect(listArchivedConversations(profileId)).toEqual(["peer-a"]);
  });

  it("unarchives a conversation", () => {
    setConversationArchived(profileId, "peer-a", true);
    setConversationArchived(profileId, "peer-a", false);
    expect(isConversationArchived(profileId, "peer-a")).toBe(false);
    expect(listArchivedConversations(profileId)).toEqual([]);
  });

  it("clears all archives (R101)", () => {
    setConversationArchived(profileId, "peer-a", true);
    setConversationArchived(profileId, "peer-b", true);
    expect(clearAllArchivedConversations(profileId)).toEqual([]);
    expect(listArchivedConversations(profileId)).toEqual([]);
  });
});
