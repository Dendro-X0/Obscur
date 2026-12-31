import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  clearAllMutedConversations,
  getConversationMutesStorageKey,
  isConversationMuted,
  listMutedConversations,
  setConversationMuted,
} from "./conversation-mutes";

describe("conversation-mutes (R62)", () => {
  const profileId = "p-mute";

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
    window.localStorage.removeItem(getConversationMutesStorageKey(profileId));
  });

  it("mutes and lists conversations", () => {
    expect(listMutedConversations(profileId)).toEqual([]);
    setConversationMuted(profileId, "Peer-A", true);
    expect(isConversationMuted(profileId, "peer-a")).toBe(true);
    expect(listMutedConversations(profileId)).toEqual(["peer-a"]);
  });

  it("unmutes a conversation", () => {
    setConversationMuted(profileId, "peer-a", true);
    setConversationMuted(profileId, "peer-a", false);
    expect(isConversationMuted(profileId, "peer-a")).toBe(false);
    expect(listMutedConversations(profileId)).toEqual([]);
  });

  it("clears all mutes (R96)", () => {
    setConversationMuted(profileId, "peer-a", true);
    setConversationMuted(profileId, "peer-b", true);
    expect(clearAllMutedConversations(profileId)).toEqual([]);
    expect(listMutedConversations(profileId)).toEqual([]);
  });
});
