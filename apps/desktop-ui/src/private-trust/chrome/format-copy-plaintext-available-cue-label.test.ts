import { describe, expect, it } from "vitest";
import { formatCopyPlaintextAvailableCueLabel } from "./format-copy-plaintext-available-cue-label";

describe("formatCopyPlaintextAvailableCueLabel", () => {
  it("returns empty when copy plaintext is not available", () => {
    expect(formatCopyPlaintextAvailableCueLabel(false)).toBe("");
    expect(formatCopyPlaintextAvailableCueLabel(null)).toBe("");
    expect(formatCopyPlaintextAvailableCueLabel(undefined)).toBe("");
  });

  it("returns Copy available when onCopyPlaintext is injected", () => {
    expect(formatCopyPlaintextAvailableCueLabel(true)).toBe("Copy available");
  });
});
