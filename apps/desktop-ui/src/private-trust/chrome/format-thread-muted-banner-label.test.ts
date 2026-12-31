import { describe, expect, it } from "vitest";
import { formatThreadMutedBannerLabel } from "./format-thread-muted-banner-label";

describe("formatThreadMutedBannerLabel", () => {
  it("returns empty when not muted", () => {
    expect(formatThreadMutedBannerLabel(false)).toBe("");
    expect(formatThreadMutedBannerLabel(null)).toBe("");
    expect(formatThreadMutedBannerLabel(undefined)).toBe("");
  });

  it("returns compact muted cue when muted", () => {
    expect(formatThreadMutedBannerLabel(true)).toBe("Notifications muted");
  });
});
