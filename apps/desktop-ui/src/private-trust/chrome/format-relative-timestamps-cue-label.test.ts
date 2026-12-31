import { describe, expect, it } from "vitest";
import { formatRelativeTimestampsCueLabel } from "./format-relative-timestamps-cue-label";

describe("formatRelativeTimestampsCueLabel", () => {
  it("returns empty when relative timestamps off", () => {
    expect(formatRelativeTimestampsCueLabel(false)).toBe("");
    expect(formatRelativeTimestampsCueLabel(null)).toBe("");
    expect(formatRelativeTimestampsCueLabel(undefined)).toBe("");
  });

  it("returns compact cue when relative timestamps on", () => {
    expect(formatRelativeTimestampsCueLabel(true)).toBe("Relative time on");
  });
});
