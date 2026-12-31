import { describe, expect, it } from "vitest";
import { formatTypingIndicatorLabel } from "./format-typing-indicator-label";

describe("formatTypingIndicatorLabel", () => {
  it("returns empty when peer label missing", () => {
    expect(formatTypingIndicatorLabel(null)).toBe("");
    expect(formatTypingIndicatorLabel("  ")).toBe("");
  });

  it("formats peer typing copy", () => {
    expect(formatTypingIndicatorLabel("Ada")).toBe("Ada is typing…");
  });
});
