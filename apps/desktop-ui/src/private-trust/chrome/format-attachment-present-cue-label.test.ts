import { describe, expect, it } from "vitest";
import { formatAttachmentPresentCueLabel } from "./format-attachment-present-cue-label";

describe("formatAttachmentPresentCueLabel", () => {
  it("returns empty when no attachment", () => {
    expect(formatAttachmentPresentCueLabel(false)).toBe("");
    expect(formatAttachmentPresentCueLabel(null)).toBe("");
    expect(formatAttachmentPresentCueLabel(undefined)).toBe("");
  });

  it("returns Attachment when present", () => {
    expect(formatAttachmentPresentCueLabel(true)).toBe("Attachment");
  });
});
