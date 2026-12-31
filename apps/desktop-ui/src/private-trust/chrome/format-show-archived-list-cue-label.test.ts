import { describe, expect, it } from "vitest";
import { formatShowArchivedListCueLabel } from "./format-show-archived-list-cue-label";

describe("formatShowArchivedListCueLabel", () => {
  it("returns empty when archived hidden", () => {
    expect(formatShowArchivedListCueLabel(false)).toBe("");
    expect(formatShowArchivedListCueLabel(null)).toBe("");
    expect(formatShowArchivedListCueLabel(undefined)).toBe("");
  });

  it("returns compact show-archived cue when active", () => {
    expect(formatShowArchivedListCueLabel(true)).toBe("Showing archived");
  });
});
