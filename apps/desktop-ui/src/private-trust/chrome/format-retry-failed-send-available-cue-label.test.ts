import { describe, expect, it } from "vitest";
import { formatRetryFailedSendAvailableCueLabel } from "./format-retry-failed-send-available-cue-label";

describe("formatRetryFailedSendAvailableCueLabel", () => {
  it("returns empty when retry is not available", () => {
    expect(formatRetryFailedSendAvailableCueLabel(false)).toBe("");
    expect(formatRetryFailedSendAvailableCueLabel(null)).toBe("");
    expect(formatRetryFailedSendAvailableCueLabel(undefined)).toBe("");
  });

  it("returns Retry available when retry action is injectable", () => {
    expect(formatRetryFailedSendAvailableCueLabel(true)).toBe("Retry available");
  });
});
