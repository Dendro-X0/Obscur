import { describe, expect, it } from "vitest";
import { formatMessageOverflowOpenCueLabel } from "./format-message-overflow-open-cue-label";

describe("formatMessageOverflowOpenCueLabel", () => {
  it("returns empty when menu closed", () => {
    expect(formatMessageOverflowOpenCueLabel(false)).toBe("");
    expect(formatMessageOverflowOpenCueLabel(null)).toBe("");
    expect(formatMessageOverflowOpenCueLabel(undefined)).toBe("");
  });

  it("returns open cue when menu open", () => {
    expect(formatMessageOverflowOpenCueLabel(true)).toBe("More menu open");
  });
});
