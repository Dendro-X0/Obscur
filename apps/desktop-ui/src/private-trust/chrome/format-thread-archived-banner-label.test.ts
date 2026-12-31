import { describe, expect, it } from "vitest";
import { formatThreadArchivedBannerLabel } from "./format-thread-archived-banner-label";

describe("formatThreadArchivedBannerLabel", () => {
  it("returns empty when not archived", () => {
    expect(formatThreadArchivedBannerLabel(false)).toBe("");
    expect(formatThreadArchivedBannerLabel(null)).toBe("");
    expect(formatThreadArchivedBannerLabel(undefined)).toBe("");
  });

  it("returns compact archived cue when archived", () => {
    expect(formatThreadArchivedBannerLabel(true)).toBe("Archived on this device");
  });
});
