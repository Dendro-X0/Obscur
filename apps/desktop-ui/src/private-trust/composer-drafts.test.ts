import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  clearAllComposerDrafts,
  clearComposerDraft,
  getComposerDraftsStorageKey,
  listComposerDraftIds,
  readComposerDraft,
  writeComposerDraft,
} from "./composer-drafts";

describe("composer-drafts (R56)", () => {
  const profileId = "p-draft";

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
    window.localStorage.removeItem(getComposerDraftsStorageKey(profileId));
  });

  it("round-trips a draft per conversation", () => {
    expect(readComposerDraft(profileId, "peer-a")).toBe("");
    writeComposerDraft(profileId, "peer-a", "hello");
    expect(readComposerDraft(profileId, "peer-a")).toBe("hello");
    expect(readComposerDraft(profileId, "peer-b")).toBe("");
  });

  it("clearComposerDraft removes the entry", () => {
    writeComposerDraft(profileId, "peer-a", "gone");
    clearComposerDraft(profileId, "peer-a");
    expect(readComposerDraft(profileId, "peer-a")).toBe("");
  });

  it("empty text clears without inventing Soft L3 / Continuity", () => {
    writeComposerDraft(profileId, "peer-a", "x");
    writeComposerDraft(profileId, "peer-a", "   ");
    expect(readComposerDraft(profileId, "peer-a")).toBe("");
  });

  it("lists draft ids (R106)", () => {
    writeComposerDraft(profileId, "peer-a", "one");
    writeComposerDraft(profileId, "peer-b", "two");
    expect(listComposerDraftIds(profileId).sort()).toEqual(["peer-a", "peer-b"]);
  });

  it("clearAllComposerDrafts wipes the map (R133)", () => {
    writeComposerDraft(profileId, "peer-a", "one");
    writeComposerDraft(profileId, "peer-b", "two");
    expect(clearAllComposerDrafts(profileId)).toEqual([]);
    expect(listComposerDraftIds(profileId)).toEqual([]);
    expect(readComposerDraft(profileId, "peer-a")).toBe("");
  });
});
