import { describe, expect, it } from "vitest";
import { formatMessageStarredCueLabel } from "./format-message-starred-cue-label";

describe("formatMessageStarredCueLabel", () => {
  it("returns empty when not starred", () => {
    expect(formatMessageStarredCueLabel(false)).toBe("");
    expect(formatMessageStarredCueLabel(null)).toBe("");
    expect(formatMessageStarredCueLabel(undefined)).toBe("");
  });

  it("returns Starred when starred", () => {
    expect(formatMessageStarredCueLabel(true)).toBe("Starred");
  });
});
