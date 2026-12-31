import { describe, expect, it } from "vitest";
import { formatAttachmentFetchBusyCueLabel } from "./format-attachment-fetch-busy-cue-label";

describe("formatAttachmentFetchBusyCueLabel", () => {
  it("returns empty when not busy", () => {
    expect(formatAttachmentFetchBusyCueLabel(false)).toBe("");
    expect(formatAttachmentFetchBusyCueLabel(null)).toBe("");
    expect(formatAttachmentFetchBusyCueLabel(undefined)).toBe("");
  });

  it("returns Fetching attachment… when busy", () => {
    expect(formatAttachmentFetchBusyCueLabel(true)).toBe("Fetching attachment…");
  });
});
