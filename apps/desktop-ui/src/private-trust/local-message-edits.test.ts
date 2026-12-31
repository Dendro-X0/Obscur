import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  applyLocalMessageEdits,
  clearLocalMessageEdit,
  clearLocalMessageEditsForConversation,
  getLocalMessageEditsStorageKey,
  readLocalMessageEdit,
  writeLocalMessageEdit,
} from "./local-message-edits";

describe("F1b local-message-edits", () => {
  const profileId = "f1b-test-profile";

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
    window.localStorage.removeItem(getLocalMessageEditsStorageKey(profileId));
  });

  it("writes · reads · applies · clears", () => {
    const saved = writeLocalMessageEdit(profileId, {
      messageId: "m1",
      conversationId: "c1",
      body: "edited body",
    });
    expect(saved.body).toBe("edited body");
    expect(saved.editedAtUnixMs).toBeGreaterThan(0);
    expect(readLocalMessageEdit(profileId, "m1")?.body).toBe("edited body");

    const rows = applyLocalMessageEdits(profileId, [
      { id: "m1", body: "old", direction: "out" as const },
      { id: "m2", body: "other", direction: "in" as const },
    ]);
    expect(rows[0]?.body).toBe("edited body");
    expect(rows[0]?.editedAtUnixMs).toBe(saved.editedAtUnixMs);
    expect(rows[1]?.body).toBe("other");

    clearLocalMessageEdit(profileId, "m1");
    expect(readLocalMessageEdit(profileId, "m1")).toBeNull();

    writeLocalMessageEdit(profileId, {
      messageId: "m3",
      conversationId: "c1",
      body: "x",
    });
    clearLocalMessageEditsForConversation(profileId, "c1");
    expect(readLocalMessageEdit(profileId, "m3")).toBeNull();
  });
});
