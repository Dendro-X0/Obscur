import { describe, expect, it } from "vitest";
import { formatMessageOutgoingCueLabel } from "./format-message-outgoing-cue-label";

describe("formatMessageOutgoingCueLabel", () => {
  it("returns empty when message is not outgoing", () => {
    expect(formatMessageOutgoingCueLabel(false)).toBe("");
    expect(formatMessageOutgoingCueLabel(null)).toBe("");
    expect(formatMessageOutgoingCueLabel(undefined)).toBe("");
  });

  it("returns Outgoing when direction is out", () => {
    expect(formatMessageOutgoingCueLabel(true)).toBe("Outgoing");
  });
});
