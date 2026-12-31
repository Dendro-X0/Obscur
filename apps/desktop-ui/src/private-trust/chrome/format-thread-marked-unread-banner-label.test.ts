import { describe, expect, it } from "vitest";
import { formatThreadMarkedUnreadBannerLabel } from "./format-thread-marked-unread-banner-label";

describe("formatThreadMarkedUnreadBannerLabel", () => {
  it("returns empty when not marked unread", () => {
    expect(formatThreadMarkedUnreadBannerLabel(false)).toBe("");
    expect(formatThreadMarkedUnreadBannerLabel(null)).toBe("");
    expect(formatThreadMarkedUnreadBannerLabel(undefined)).toBe("");
  });

  it("returns compact marked-unread cue when set", () => {
    expect(formatThreadMarkedUnreadBannerLabel(true)).toBe("Marked unread on this device");
  });
});
