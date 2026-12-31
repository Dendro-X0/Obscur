import { describe, expect, it } from "vitest";
import { formatLongMessageCollapsibleCueLabel } from "./format-long-message-collapsible-cue-label";

describe("formatLongMessageCollapsibleCueLabel", () => {
  it("returns empty when not collapsible", () => {
    expect(formatLongMessageCollapsibleCueLabel(false)).toBe("");
    expect(formatLongMessageCollapsibleCueLabel(null)).toBe("");
    expect(formatLongMessageCollapsibleCueLabel(undefined)).toBe("");
  });

  it("returns Long message when collapsible", () => {
    expect(formatLongMessageCollapsibleCueLabel(true)).toBe("Long message");
  });
});
