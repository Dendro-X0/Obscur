import { describe, expect, it } from "vitest";
import { formatComposerSavedDraftCueLabel } from "./format-composer-saved-draft-cue-label";

describe("formatComposerSavedDraftCueLabel", () => {
  it("returns empty when no saved draft", () => {
    expect(formatComposerSavedDraftCueLabel(false)).toBe("");
    expect(formatComposerSavedDraftCueLabel(null)).toBe("");
    expect(formatComposerSavedDraftCueLabel(undefined)).toBe("");
  });

  it("returns compact saved-draft cue when present", () => {
    expect(formatComposerSavedDraftCueLabel(true)).toBe("Draft saved on this device");
  });
});
