import { describe, expect, it } from "vitest";
import { formatLongMessageCollapsedCueLabel } from "./format-long-message-collapsed-cue-label";

describe("formatLongMessageCollapsedCueLabel", () => {
  it("returns empty when not collapsed", () => {
    expect(formatLongMessageCollapsedCueLabel(false)).toBe("");
    expect(formatLongMessageCollapsedCueLabel(null)).toBe("");
    expect(formatLongMessageCollapsedCueLabel(undefined)).toBe("");
  });

  it("returns Collapsed when collapsed", () => {
    expect(formatLongMessageCollapsedCueLabel(true)).toBe("Collapsed");
  });
});
