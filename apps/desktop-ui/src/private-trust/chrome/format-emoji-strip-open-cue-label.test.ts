import { describe, expect, it } from "vitest";
import { formatEmojiStripOpenCueLabel } from "./format-emoji-strip-open-cue-label";

describe("formatEmojiStripOpenCueLabel", () => {
  it("returns empty when strip closed", () => {
    expect(formatEmojiStripOpenCueLabel(false)).toBe("");
    expect(formatEmojiStripOpenCueLabel(null)).toBe("");
    expect(formatEmojiStripOpenCueLabel(undefined)).toBe("");
  });

  it("returns open cue when strip open", () => {
    expect(formatEmojiStripOpenCueLabel(true)).toBe("Emoji strip open");
  });
});
