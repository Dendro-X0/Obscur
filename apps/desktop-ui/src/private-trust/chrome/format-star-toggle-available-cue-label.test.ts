import { describe, expect, it } from "vitest";
import { formatStarToggleAvailableCueLabel } from "./format-star-toggle-available-cue-label";

describe("formatStarToggleAvailableCueLabel", () => {
  it("returns empty when star toggle is not available", () => {
    expect(formatStarToggleAvailableCueLabel(false)).toBe("");
    expect(formatStarToggleAvailableCueLabel(null)).toBe("");
    expect(formatStarToggleAvailableCueLabel(undefined)).toBe("");
  });

  it("returns Star available when onToggleStar is injected", () => {
    expect(formatStarToggleAvailableCueLabel(true)).toBe("Star available");
  });
});
