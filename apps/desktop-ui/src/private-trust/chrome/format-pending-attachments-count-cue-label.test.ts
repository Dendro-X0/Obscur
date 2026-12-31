import { describe, expect, it } from "vitest";
import { formatPendingAttachmentsCountCueLabel } from "./format-pending-attachments-count-cue-label";

describe("formatPendingAttachmentsCountCueLabel", () => {
  it("returns empty when count is zero or invalid", () => {
    expect(formatPendingAttachmentsCountCueLabel(0)).toBe("");
    expect(formatPendingAttachmentsCountCueLabel(null)).toBe("");
    expect(formatPendingAttachmentsCountCueLabel(undefined)).toBe("");
    expect(formatPendingAttachmentsCountCueLabel(-1)).toBe("");
  });

  it("formats singular and plural counts", () => {
    expect(formatPendingAttachmentsCountCueLabel(1)).toBe("1 file staged");
    expect(formatPendingAttachmentsCountCueLabel(3)).toBe("3 files staged");
  });
});
