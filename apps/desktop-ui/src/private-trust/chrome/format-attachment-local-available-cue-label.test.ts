import { describe, expect, it } from "vitest";
import { formatAttachmentLocalAvailableCueLabel } from "./format-attachment-local-available-cue-label";

describe("formatAttachmentLocalAvailableCueLabel", () => {
  it("returns empty when not local", () => {
    expect(formatAttachmentLocalAvailableCueLabel(false)).toBe("");
    expect(formatAttachmentLocalAvailableCueLabel(null)).toBe("");
    expect(formatAttachmentLocalAvailableCueLabel(undefined)).toBe("");
  });

  it("returns Local attachment when available", () => {
    expect(formatAttachmentLocalAvailableCueLabel(true)).toBe("Local attachment");
  });
});
