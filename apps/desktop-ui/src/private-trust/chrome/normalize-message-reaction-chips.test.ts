import { describe, expect, it } from "vitest";
import { MESSAGE_REACTION_EMOJI } from "./message-reaction-emoji";
import { normalizeMessageReactionChips } from "./normalize-message-reaction-chips";

describe("normalizeMessageReactionChips", () => {
  it("keeps known emoji with positive counts · drops zero/unknown", () => {
    expect(normalizeMessageReactionChips({
      [MESSAGE_REACTION_EMOJI[0]]: 2,
      [MESSAGE_REACTION_EMOJI[1]]: 0,
      "🚀": 3,
    })).toEqual([{ emoji: MESSAGE_REACTION_EMOJI[0], count: 2 }]);
  });

  it("returns empty for null/undefined", () => {
    expect(normalizeMessageReactionChips(null)).toEqual([]);
    expect(normalizeMessageReactionChips(undefined)).toEqual([]);
  });
});
