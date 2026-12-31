import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  clearAllGroupComposerDrafts,
  clearGroupComposerDraft,
  getGroupComposerDraftsStorageKey,
  listGroupComposerDraftIds,
  readGroupComposerDraft,
  writeGroupComposerDraft,
} from "./group-composer-drafts";

describe("group-composer-drafts (R59)", () => {
  const profileId = "p-group-draft";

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
    window.localStorage.removeItem(getGroupComposerDraftsStorageKey(profileId));
  });

  it("round-trips a draft per room", () => {
    expect(readGroupComposerDraft(profileId, "room-a")).toBe("");
    writeGroupComposerDraft(profileId, "room-a", "hello group");
    expect(readGroupComposerDraft(profileId, "room-a")).toBe("hello group");
    expect(readGroupComposerDraft(profileId, "room-b")).toBe("");
  });

  it("clearGroupComposerDraft removes the entry", () => {
    writeGroupComposerDraft(profileId, "room-a", "gone");
    clearGroupComposerDraft(profileId, "room-a");
    expect(readGroupComposerDraft(profileId, "room-a")).toBe("");
  });

  it("lists draft ids (R107)", () => {
    writeGroupComposerDraft(profileId, "room-a", "one");
    writeGroupComposerDraft(profileId, "room-b", "two");
    expect(listGroupComposerDraftIds(profileId).sort()).toEqual(["room-a", "room-b"]);
  });

  it("clearAllGroupComposerDrafts wipes the map (R134)", () => {
    writeGroupComposerDraft(profileId, "room-a", "one");
    writeGroupComposerDraft(profileId, "room-b", "two");
    expect(clearAllGroupComposerDrafts(profileId)).toEqual([]);
    expect(listGroupComposerDraftIds(profileId)).toEqual([]);
    expect(readGroupComposerDraft(profileId, "room-a")).toBe("");
  });
});
