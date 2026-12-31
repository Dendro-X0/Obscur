import { describe, expect, it } from "vitest";
import { insertComposerQuickEmoji } from "./insert-composer-quick-emoji";

describe("insertComposerQuickEmoji", () => {
  it("appends when cursor omitted", () => {
    expect(insertComposerQuickEmoji({ draft: "hi", emoji: "👍" })).toBe("hi👍");
  });

  it("inserts at cursor index", () => {
    expect(insertComposerQuickEmoji({
      draft: "ab",
      emoji: "🔥",
      cursorIndex: 1,
    })).toBe("a🔥b");
  });

  it("ignores empty emoji", () => {
    expect(insertComposerQuickEmoji({ draft: "x", emoji: "" })).toBe("x");
  });
});
