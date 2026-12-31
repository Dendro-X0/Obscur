import { describe, expect, it } from "vitest";
import { formatThreadPinnedBannerLabel } from "./format-thread-pinned-banner-label";

describe("formatThreadPinnedBannerLabel", () => {
  it("returns empty when not pinned", () => {
    expect(formatThreadPinnedBannerLabel(false)).toBe("");
    expect(formatThreadPinnedBannerLabel(null)).toBe("");
    expect(formatThreadPinnedBannerLabel(undefined)).toBe("");
  });

  it("returns compact pinned cue when pinned", () => {
    expect(formatThreadPinnedBannerLabel(true)).toBe("Pinned on this device");
  });
});
