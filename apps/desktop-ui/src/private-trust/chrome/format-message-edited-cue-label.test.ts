import { describe, expect, it } from "vitest";
import { formatMessageEditedCueLabel } from "./format-message-edited-cue-label";

describe("formatMessageEditedCueLabel", () => {
  it("returns empty when no edit timestamp", () => {
    expect(formatMessageEditedCueLabel(null)).toBe("");
    expect(formatMessageEditedCueLabel(undefined)).toBe("");
    expect(formatMessageEditedCueLabel(0)).toBe("");
    expect(formatMessageEditedCueLabel(Number.NaN)).toBe("");
  });

  it("returns Edited when editedAtUnixMs is set", () => {
    expect(formatMessageEditedCueLabel(1_700_000_000_000)).toBe("Edited");
  });
});
