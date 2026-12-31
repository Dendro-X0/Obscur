import { describe, expect, it } from "vitest";
import { formatListSortModeCueLabel } from "./format-list-sort-mode-cue-label";

describe("formatListSortModeCueLabel", () => {
  it("returns empty for newest or missing", () => {
    expect(formatListSortModeCueLabel("newest")).toBe("");
    expect(formatListSortModeCueLabel(null)).toBe("");
    expect(formatListSortModeCueLabel(undefined)).toBe("");
  });

  it("returns Sort label for non-default modes", () => {
    expect(formatListSortModeCueLabel("oldest")).toBe("Sort: Oldest");
    expect(formatListSortModeCueLabel("name-asc")).toBe("Sort: Name A–Z");
  });
});
