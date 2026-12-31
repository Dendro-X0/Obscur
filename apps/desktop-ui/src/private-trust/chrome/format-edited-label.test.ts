import { describe, expect, it } from "vitest";
import { formatEditedLabel } from "./format-edited-label";

describe("formatEditedLabel", () => {
  const now = 1_700_000_000_000;

  it("returns empty for missing / invalid", () => {
    expect(formatEditedLabel(null, now)).toBe("");
    expect(formatEditedLabel(undefined, now)).toBe("");
    expect(formatEditedLabel(0, now)).toBe("");
    expect(formatEditedLabel(Number.NaN, now)).toBe("");
  });

  it("returns edited for recent edit", () => {
    expect(formatEditedLabel(now - 15_000, now)).toBe("edited");
  });

  it("returns relative minutes / hours then bare edited", () => {
    expect(formatEditedLabel(now - 120_000, now)).toBe("edited 2m ago");
    expect(formatEditedLabel(now - 7_200_000, now)).toBe("edited 2h ago");
    expect(formatEditedLabel(now - 172_800_000, now)).toBe("edited");
  });
});
