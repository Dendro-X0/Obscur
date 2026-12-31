import { describe, expect, it } from "vitest";
import { formatStarredOnlyThreadCueLabel } from "./format-starred-only-thread-cue-label";

describe("formatStarredOnlyThreadCueLabel", () => {
  it("returns empty when not starred-only", () => {
    expect(formatStarredOnlyThreadCueLabel(false)).toBe("");
    expect(formatStarredOnlyThreadCueLabel(null)).toBe("");
    expect(formatStarredOnlyThreadCueLabel(undefined)).toBe("");
  });

  it("returns compact starred-only cue when active", () => {
    expect(formatStarredOnlyThreadCueLabel(true)).toBe("Showing starred only");
  });
});
