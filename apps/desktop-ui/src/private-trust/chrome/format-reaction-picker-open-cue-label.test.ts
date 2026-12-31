import { describe, expect, it } from "vitest";
import { formatReactionPickerOpenCueLabel } from "./format-reaction-picker-open-cue-label";

describe("formatReactionPickerOpenCueLabel", () => {
  it("returns empty when picker closed", () => {
    expect(formatReactionPickerOpenCueLabel(false)).toBe("");
    expect(formatReactionPickerOpenCueLabel(null)).toBe("");
    expect(formatReactionPickerOpenCueLabel(undefined)).toBe("");
  });

  it("returns open cue when picker open", () => {
    expect(formatReactionPickerOpenCueLabel(true)).toBe("Reaction picker open");
  });
});
