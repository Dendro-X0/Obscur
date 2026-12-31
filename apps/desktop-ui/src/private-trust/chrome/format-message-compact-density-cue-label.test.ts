import { describe, expect, it } from "vitest";
import { formatMessageCompactDensityCueLabel } from "./format-message-compact-density-cue-label";

describe("formatMessageCompactDensityCueLabel", () => {
  it("returns empty when not compact", () => {
    expect(formatMessageCompactDensityCueLabel("default")).toBe("");
    expect(formatMessageCompactDensityCueLabel(null)).toBe("");
    expect(formatMessageCompactDensityCueLabel(undefined)).toBe("");
  });

  it("returns Compact when compact", () => {
    expect(formatMessageCompactDensityCueLabel("compact")).toBe("Compact");
  });
});
