import { describe, expect, it } from "vitest";
import { formatMessageClockTimestampCueLabel } from "./format-message-clock-timestamp-cue-label";

describe("formatMessageClockTimestampCueLabel", () => {
  it("returns empty when timestamp mode is relative", () => {
    expect(formatMessageClockTimestampCueLabel("relative")).toBe("");
  });

  it("returns Clock time for clock mode and default", () => {
    expect(formatMessageClockTimestampCueLabel("clock")).toBe("Clock time");
    expect(formatMessageClockTimestampCueLabel(null)).toBe("Clock time");
    expect(formatMessageClockTimestampCueLabel(undefined)).toBe("Clock time");
  });
});
