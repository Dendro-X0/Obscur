import { describe, expect, it } from "vitest";
import { formatDeleteLocalAvailableCueLabel } from "./format-delete-local-available-cue-label";

describe("formatDeleteLocalAvailableCueLabel", () => {
  it("returns empty when delete local is not available", () => {
    expect(formatDeleteLocalAvailableCueLabel(false)).toBe("");
    expect(formatDeleteLocalAvailableCueLabel(null)).toBe("");
    expect(formatDeleteLocalAvailableCueLabel(undefined)).toBe("");
  });

  it("returns Delete available when onDeleteLocal is injected", () => {
    expect(formatDeleteLocalAvailableCueLabel(true)).toBe("Delete available");
  });
});
