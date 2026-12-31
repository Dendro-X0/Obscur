import { describe, expect, it } from "vitest";
import { formatCopyPlaintextBusyCueLabel } from "./format-copy-plaintext-busy-cue-label";

describe("formatCopyPlaintextBusyCueLabel", () => {
  it("returns empty when not busy", () => {
    expect(formatCopyPlaintextBusyCueLabel(false)).toBe("");
    expect(formatCopyPlaintextBusyCueLabel(null)).toBe("");
    expect(formatCopyPlaintextBusyCueLabel(undefined)).toBe("");
  });

  it("returns Copying… when busy", () => {
    expect(formatCopyPlaintextBusyCueLabel(true)).toBe("Copying…");
  });
});
