import { describe, expect, it } from "vitest";
import { formatReplyQuotePresentCueLabel } from "./format-reply-quote-present-cue-label";

describe("formatReplyQuotePresentCueLabel", () => {
  it("returns empty when no quote", () => {
    expect(formatReplyQuotePresentCueLabel("")).toBe("");
    expect(formatReplyQuotePresentCueLabel("   ")).toBe("");
    expect(formatReplyQuotePresentCueLabel(null)).toBe("");
    expect(formatReplyQuotePresentCueLabel(undefined)).toBe("");
  });

  it("returns Reply quote when snippet present", () => {
    expect(formatReplyQuotePresentCueLabel("prior line")).toBe("Reply quote");
  });
});
