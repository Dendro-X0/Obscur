import { describe, expect, it } from "vitest";
import { formatListFilterTextCueLabel } from "./format-list-filter-text-cue-label";

describe("formatListFilterTextCueLabel", () => {
  it("returns empty when filter blank", () => {
    expect(formatListFilterTextCueLabel("")).toBe("");
    expect(formatListFilterTextCueLabel("   ")).toBe("");
    expect(formatListFilterTextCueLabel(null)).toBe("");
    expect(formatListFilterTextCueLabel(undefined)).toBe("");
  });

  it("returns Filter label for non-empty text", () => {
    expect(formatListFilterTextCueLabel(" alice ")).toBe("Filter: alice");
  });
});
