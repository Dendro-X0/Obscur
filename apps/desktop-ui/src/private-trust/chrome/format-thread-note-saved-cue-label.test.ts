import { describe, expect, it } from "vitest";
import { formatThreadNoteSavedCueLabel } from "./format-thread-note-saved-cue-label";

describe("formatThreadNoteSavedCueLabel", () => {
  it("returns empty when no saved note", () => {
    expect(formatThreadNoteSavedCueLabel(false)).toBe("");
    expect(formatThreadNoteSavedCueLabel(null)).toBe("");
    expect(formatThreadNoteSavedCueLabel(undefined)).toBe("");
  });

  it("returns compact saved-note cue when present", () => {
    expect(formatThreadNoteSavedCueLabel(true)).toBe("Note saved on this device");
  });
});
