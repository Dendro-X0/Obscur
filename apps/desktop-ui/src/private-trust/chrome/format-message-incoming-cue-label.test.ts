import { describe, expect, it } from "vitest";
import { formatMessageIncomingCueLabel } from "./format-message-incoming-cue-label";

describe("formatMessageIncomingCueLabel", () => {
  it("returns empty when message is not incoming", () => {
    expect(formatMessageIncomingCueLabel(false)).toBe("");
    expect(formatMessageIncomingCueLabel(null)).toBe("");
    expect(formatMessageIncomingCueLabel(undefined)).toBe("");
  });

  it("returns Incoming when direction is in", () => {
    expect(formatMessageIncomingCueLabel(true)).toBe("Incoming");
  });
});
