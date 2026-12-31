import { describe, expect, it } from "vitest";
import { formatLongMessageExpandedCueLabel } from "./format-long-message-expanded-cue-label";

describe("formatLongMessageExpandedCueLabel", () => {
  it("returns empty when collapsed or unset", () => {
    expect(formatLongMessageExpandedCueLabel(false)).toBe("");
    expect(formatLongMessageExpandedCueLabel(null)).toBe("");
    expect(formatLongMessageExpandedCueLabel(undefined)).toBe("");
  });

  it("returns Expanded when expanded", () => {
    expect(formatLongMessageExpandedCueLabel(true)).toBe("Expanded");
  });
});
