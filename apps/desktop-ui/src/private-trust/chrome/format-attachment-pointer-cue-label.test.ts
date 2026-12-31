import { describe, expect, it } from "vitest";
import { formatAttachmentPointerCueLabel } from "./format-attachment-pointer-cue-label";

describe("formatAttachmentPointerCueLabel", () => {
  it("returns empty when not pointer", () => {
    expect(formatAttachmentPointerCueLabel(false)).toBe("");
    expect(formatAttachmentPointerCueLabel(null)).toBe("");
    expect(formatAttachmentPointerCueLabel(undefined)).toBe("");
  });

  it("returns Pointer attachment when pointer", () => {
    expect(formatAttachmentPointerCueLabel(true)).toBe("Pointer attachment");
  });
});
