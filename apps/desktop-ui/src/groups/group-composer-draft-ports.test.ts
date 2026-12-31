import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  clearAllGroupComposerDraftsViaPorts,
  clearGroupComposerDraftViaPorts,
  listGroupComposerDraftIdsViaPorts,
  loadGroupComposerDraftViaPorts,
  persistGroupComposerDraftViaPorts,
} from "./group-composer-draft-ports";
import {
  getGroupComposerDraftsStorageKey,
  readGroupComposerDraft,
  writeGroupComposerDraft,
} from "./group-composer-drafts";
import { createLabJoinedGroupsPorts } from "./lab-joined-groups-ports";

describe("group-composer-draft-ports (F1d)", () => {
  const profileId = "p-f1d";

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

  it("lab ports round-trip Groups draft residue · ≠ multiparty sync Pass", async () => {
    const ports = createLabJoinedGroupsPorts();
    await persistGroupComposerDraftViaPorts(ports, profileId, "room-a", "hello groups");
    expect(await loadGroupComposerDraftViaPorts(ports, profileId, "room-a")).toBe("hello groups");
    expect(await listGroupComposerDraftIdsViaPorts(ports, profileId)).toEqual(["room-a"]);
    await clearGroupComposerDraftViaPorts(ports, profileId, "room-a");
    expect(await loadGroupComposerDraftViaPorts(ports, profileId, "room-a")).toBe("");
  });

  it("falls back to localStorage helpers when ports omit drafts", async () => {
    writeGroupComposerDraft(profileId, "room-x", "fallback");
    expect(await loadGroupComposerDraftViaPorts(null, profileId, "room-x")).toBe("fallback");
    await persistGroupComposerDraftViaPorts(undefined, profileId, "room-y", "y");
    expect(readGroupComposerDraft(profileId, "room-y")).toBe("y");
    await clearAllGroupComposerDraftsViaPorts(null, profileId);
    expect(await listGroupComposerDraftIdsViaPorts(null, profileId)).toEqual([]);
  });
});
