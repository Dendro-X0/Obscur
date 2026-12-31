import { describe, expect, it } from "vitest";
import { formatReplyActionAvailableCueLabel } from "./format-reply-action-available-cue-label";

describe("formatReplyActionAvailableCueLabel", () => {
  it("returns empty when reply action is not available", () => {
    expect(formatReplyActionAvailableCueLabel(false)).toBe("");
    expect(formatReplyActionAvailableCueLabel(null)).toBe("");
    expect(formatReplyActionAvailableCueLabel(undefined)).toBe("");
  });

  it("returns Reply available when onReplyCue is injected", () => {
    expect(formatReplyActionAvailableCueLabel(true)).toBe("Reply available");
  });
});
