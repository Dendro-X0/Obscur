import { describe, expect, it } from "vitest";
import { formatOverflowMenuAvailableCueLabel } from "./format-overflow-menu-available-cue-label";

describe("formatOverflowMenuAvailableCueLabel", () => {
  it("returns empty when overflow menu is not available", () => {
    expect(formatOverflowMenuAvailableCueLabel(false)).toBe("");
    expect(formatOverflowMenuAvailableCueLabel(null)).toBe("");
    expect(formatOverflowMenuAvailableCueLabel(undefined)).toBe("");
  });

  it("returns More available when overflow items are non-empty", () => {
    expect(formatOverflowMenuAvailableCueLabel(true)).toBe("More available");
  });
});
