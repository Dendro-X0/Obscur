import { describe, expect, it } from "vitest";
import { formatReactionPickerAvailableCueLabel } from "./format-reaction-picker-available-cue-label";

describe("formatReactionPickerAvailableCueLabel", () => {
  it("returns empty when reaction picker is not available", () => {
    expect(formatReactionPickerAvailableCueLabel(false)).toBe("");
    expect(formatReactionPickerAvailableCueLabel(null)).toBe("");
    expect(formatReactionPickerAvailableCueLabel(undefined)).toBe("");
  });

  it("returns React available when onToggleReactionPicker is injected", () => {
    expect(formatReactionPickerAvailableCueLabel(true)).toBe("React available");
  });
});
