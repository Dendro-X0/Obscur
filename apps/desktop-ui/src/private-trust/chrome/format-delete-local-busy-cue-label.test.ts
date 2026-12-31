import { describe, expect, it } from "vitest";
import { formatDeleteLocalBusyCueLabel } from "./format-delete-local-busy-cue-label";

describe("formatDeleteLocalBusyCueLabel", () => {
  it("returns empty when not busy", () => {
    expect(formatDeleteLocalBusyCueLabel(false)).toBe("");
    expect(formatDeleteLocalBusyCueLabel(null)).toBe("");
    expect(formatDeleteLocalBusyCueLabel(undefined)).toBe("");
  });

  it("returns Deleting… when busy", () => {
    expect(formatDeleteLocalBusyCueLabel(true)).toBe("Deleting…");
  });
});
