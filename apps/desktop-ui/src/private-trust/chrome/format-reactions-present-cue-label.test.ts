import { describe, expect, it } from "vitest";
import { formatReactionsPresentCueLabel } from "./format-reactions-present-cue-label";

describe("formatReactionsPresentCueLabel", () => {
  it("returns empty when no positive counts", () => {
    expect(formatReactionsPresentCueLabel(null)).toBe("");
    expect(formatReactionsPresentCueLabel(undefined)).toBe("");
    expect(formatReactionsPresentCueLabel({})).toBe("");
    expect(formatReactionsPresentCueLabel({ "👍": 0 })).toBe("");
  });

  it("returns Reactions when any count is positive", () => {
    expect(formatReactionsPresentCueLabel({ "👍": 1 })).toBe("Reactions");
    expect(formatReactionsPresentCueLabel({ "👍": 0, "❤️": 2 })).toBe("Reactions");
  });
});
