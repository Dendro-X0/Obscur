import { describe, expect, it } from "vitest";
import { formatActiveReplyCueLabel } from "./format-active-reply-cue-label";

describe("formatActiveReplyCueLabel", () => {
  it("returns empty when reply cue inactive", () => {
    expect(formatActiveReplyCueLabel(false)).toBe("");
    expect(formatActiveReplyCueLabel(null)).toBe("");
    expect(formatActiveReplyCueLabel(undefined)).toBe("");
  });

  it("returns Replying when active", () => {
    expect(formatActiveReplyCueLabel(true)).toBe("Replying");
  });
});
