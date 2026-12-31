import { describe, expect, it } from "vitest";
import {
  formatJoinedGroupLabel,
  formatJoinedGroupSecondary,
  looksLikeOpaqueGroupLabel,
} from "./format-joined-group-label";

describe("formatJoinedGroupLabel", () => {
  it("keeps human names", () => {
    expect(formatJoinedGroupLabel("Design crits")).toBe("Design crits");
    expect(looksLikeOpaqueGroupLabel("Design crits")).toBe(false);
  });

  it("softens opaque explore / diag ids", () => {
    expect(looksLikeOpaqueGroupLabel("explore-A-my73c7v1")).toBe(true);
    expect(formatJoinedGroupLabel("diag-4mkk5", "diag-4mkk5")).toMatch(/^Community/);
  });

  it("secondary prefers member count + host", () => {
    expect(formatJoinedGroupSecondary({
      relayUrl: "wss://nos.lol",
      memberCount: 2,
    })).toBe("2 members on this device · nos.lol");
    expect(formatJoinedGroupSecondary({
      relayUrl: "",
      memberCount: 1,
    })).toBe("1 member on this device");
  });
});
