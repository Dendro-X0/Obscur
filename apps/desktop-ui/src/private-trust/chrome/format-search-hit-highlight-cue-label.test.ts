import { describe, expect, it } from "vitest";
import { formatSearchHitHighlightCueLabel } from "./format-search-hit-highlight-cue-label";

describe("formatSearchHitHighlightCueLabel", () => {
  it("returns empty when not highlighted", () => {
    expect(formatSearchHitHighlightCueLabel(false)).toBe("");
    expect(formatSearchHitHighlightCueLabel(null)).toBe("");
    expect(formatSearchHitHighlightCueLabel(undefined)).toBe("");
  });

  it("returns Search hit when highlighted", () => {
    expect(formatSearchHitHighlightCueLabel(true)).toBe("Search hit");
  });
});
