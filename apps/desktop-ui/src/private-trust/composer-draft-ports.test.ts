import { beforeEach, describe, expect, it, vi } from "vitest";
import { createLabProductSignalsPorts } from "../product-signals/lab-product-signals-ports";
import {
  clearAllComposerDraftsViaPorts,
  clearComposerDraftViaPorts,
  listComposerDraftIdsViaPorts,
  loadComposerDraftViaPorts,
  persistComposerDraftViaPorts,
} from "./composer-draft-ports";
import {
  getComposerDraftsStorageKey,
  readComposerDraft,
  writeComposerDraft,
} from "./composer-drafts";

describe("composer-draft-ports (F1c)", () => {
  const profileId = "p-f1c";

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

  it("lab ports round-trip draft residue · ≠ draft sync Pass", async () => {
    const ports = createLabProductSignalsPorts();
    await persistComposerDraftViaPorts(ports, profileId, "dm:a:b", "hello ports");
    expect(await loadComposerDraftViaPorts(ports, profileId, "dm:a:b")).toBe("hello ports");
    expect(await listComposerDraftIdsViaPorts(ports, profileId)).toEqual(["dm:a:b"]);
    await clearComposerDraftViaPorts(ports, profileId, "dm:a:b");
    expect(await loadComposerDraftViaPorts(ports, profileId, "dm:a:b")).toBe("");
    expect(await listComposerDraftIdsViaPorts(ports, profileId)).toEqual([]);
  });

  it("falls back to localStorage helpers when ports omit drafts", async () => {
    writeComposerDraft(profileId, "peer-x", "fallback");
    expect(await loadComposerDraftViaPorts(null, profileId, "peer-x")).toBe("fallback");
    await persistComposerDraftViaPorts(undefined, profileId, "peer-y", "y");
    expect(readComposerDraft(profileId, "peer-y")).toBe("y");
    expect(await listComposerDraftIdsViaPorts(null, profileId).then((ids) => [...ids].sort()))
      .toEqual(["peer-x", "peer-y"]);
    await clearAllComposerDraftsViaPorts(null, profileId);
    expect(await listComposerDraftIdsViaPorts(null, profileId)).toEqual([]);
  });

  it("clearAll via lab ports wipes the map", async () => {
    const ports = createLabProductSignalsPorts();
    await ports.setComposerDraft!({ conversationId: "a", body: "1" });
    await ports.setComposerDraft!({ conversationId: "b", body: "2" });
    await clearAllComposerDraftsViaPorts(ports, profileId);
    expect(await listComposerDraftIdsViaPorts(ports, profileId)).toEqual([]);
  });
});
