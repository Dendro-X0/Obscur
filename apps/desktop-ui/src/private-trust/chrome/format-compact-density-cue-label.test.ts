import { describe, expect, it } from "vitest";
import { formatCompactDensityCueLabel } from "./format-compact-density-cue-label";

describe("formatCompactDensityCueLabel", () => {
  it("returns empty when not compact", () => {
    expect(formatCompactDensityCueLabel(false)).toBe("");
    expect(formatCompactDensityCueLabel(null)).toBe("");
    expect(formatCompactDensityCueLabel(undefined)).toBe("");
  });

  it("returns compact cue when density is compact", () => {
    expect(formatCompactDensityCueLabel(true)).toBe("Compact density on");
  });
});
