import { describe, expect, it } from "vitest";
import { formatRetryFailedSendBusyCueLabel } from "./format-retry-failed-send-busy-cue-label";

describe("formatRetryFailedSendBusyCueLabel", () => {
  it("returns empty when not busy", () => {
    expect(formatRetryFailedSendBusyCueLabel(false)).toBe("");
    expect(formatRetryFailedSendBusyCueLabel(null)).toBe("");
    expect(formatRetryFailedSendBusyCueLabel(undefined)).toBe("");
  });

  it("returns Retrying… when busy", () => {
    expect(formatRetryFailedSendBusyCueLabel(true)).toBe("Retrying…");
  });
});
