import { describe, expect, it } from "vitest";
import { formatAttachmentFetchEnabledCueLabel } from "./format-attachment-fetch-enabled-cue-label";

describe("formatAttachmentFetchEnabledCueLabel", () => {
  it("returns empty when fetch is not enabled-and-missing", () => {
    expect(formatAttachmentFetchEnabledCueLabel(false)).toBe("");
    expect(formatAttachmentFetchEnabledCueLabel(null)).toBe("");
    expect(formatAttachmentFetchEnabledCueLabel(undefined)).toBe("");
  });

  it("returns Fetch available when enabled and bytes missing", () => {
    expect(formatAttachmentFetchEnabledCueLabel(true)).toBe("Fetch available");
  });
});
