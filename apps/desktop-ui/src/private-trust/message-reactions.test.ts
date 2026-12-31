import { beforeEach, describe, expect, it, vi } from "vitest";
import { MESSAGE_REACTION_EMOJI } from "./chrome/message-reaction-emoji";
import {
  getMessageReactions,
  getMessageReactionsStorageKey,
  listMessageReactionsStore,
  toggleMessageReaction,
} from "./message-reactions";

const PROFILE = "u23-lab";

describe("message-reactions device-local residue", () => {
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
    window.localStorage.removeItem(getMessageReactionsStorageKey(PROFILE));
  });

  it("toggles emoji on/off per message · ≠ sync invent", () => {
    const emoji = MESSAGE_REACTION_EMOJI[0];
    const afterAdd = toggleMessageReaction(PROFILE, "msg-1", emoji);
    expect(afterAdd["msg-1"]?.[emoji]).toBe(1);
    expect(getMessageReactions(PROFILE, "msg-1")[emoji]).toBe(1);

    const afterRemove = toggleMessageReaction(PROFILE, "msg-1", emoji);
    expect(afterRemove["msg-1"]).toBeUndefined();
    expect(listMessageReactionsStore(PROFILE)).toEqual({});
  });
});
