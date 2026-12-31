import { describe, expect, it } from "vitest";
import { formatMessageRelativeTimestampCueLabel } from "./format-message-relative-timestamp-cue-label";

describe("formatMessageRelativeTimestampCueLabel", () => {
  it("returns empty when not relative", () => {
    expect(formatMessageRelativeTimestampCueLabel("clock")).toBe("");
    expect(formatMessageRelativeTimestampCueLabel(null)).toBe("");
    expect(formatMessageRelativeTimestampCueLabel(undefined)).toBe("");
  });

  it("returns Relative time when relative", () => {
    expect(formatMessageRelativeTimestampCueLabel("relative")).toBe("Relative time");
  });
});
