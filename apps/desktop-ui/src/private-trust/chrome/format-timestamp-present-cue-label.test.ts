import { describe, expect, it } from "vitest";
import { formatTimestampPresentCueLabel } from "./format-timestamp-present-cue-label";

describe("formatTimestampPresentCueLabel", () => {
  it("returns empty when timestamp is not present", () => {
    expect(formatTimestampPresentCueLabel(false)).toBe("");
    expect(formatTimestampPresentCueLabel(null)).toBe("");
    expect(formatTimestampPresentCueLabel(undefined)).toBe("");
  });

  it("returns Timestamp when sentAtUnixMs is a number", () => {
    expect(formatTimestampPresentCueLabel(true)).toBe("Timestamp");
  });
});
