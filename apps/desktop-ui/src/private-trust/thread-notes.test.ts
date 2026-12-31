import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  clearAllThreadNotes,
  clearThreadNote,
  getThreadNotesStorageKey,
  listThreadNoteScopeIds,
  readThreadNote,
  writeThreadNote,
} from "./thread-notes";

describe("thread-notes (R79)", () => {
  const profileId = "p-notes";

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
    window.localStorage.removeItem(getThreadNotesStorageKey(profileId));
  });

  it("writes and reads a note", () => {
    expect(readThreadNote(profileId, "c1")).toBe("");
    writeThreadNote(profileId, "c1", "remember call");
    expect(readThreadNote(profileId, "c1")).toBe("remember call");
  });

  it("clears a note", () => {
    writeThreadNote(profileId, "c1", "temp");
    clearThreadNote(profileId, "c1");
    expect(readThreadNote(profileId, "c1")).toBe("");
  });

  it("lists and clears all notes (R105)", () => {
    writeThreadNote(profileId, "c1", "one");
    writeThreadNote(profileId, "c2", "two");
    expect(listThreadNoteScopeIds(profileId).sort()).toEqual(["c1", "c2"]);
    expect(clearAllThreadNotes(profileId)).toEqual([]);
    expect(listThreadNoteScopeIds(profileId)).toEqual([]);
  });
});
