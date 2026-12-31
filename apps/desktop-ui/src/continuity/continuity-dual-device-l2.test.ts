import { describe, expect, it } from "vitest";
import {
  continuityDualDeviceL2Met,
  continuityPassMarketingClaimable,
} from "./continuity-dual-device-l2";

describe("continuity-dual-device-l2 (R6c)", () => {
  it("refuses Blocked/Partial/missing", () => {
    expect(continuityDualDeviceL2Met(null)).toBe(false);
    expect(continuityDualDeviceL2Met({ verdict: "Blocked", dualDeviceL2Pass: false })).toBe(false);
    expect(continuityDualDeviceL2Met({ verdict: "Partial", dualDeviceL2Pass: false })).toBe(false);
    expect(continuityDualDeviceL2Met({ verdict: "Pass", dualDeviceL2Pass: false })).toBe(false);
  });

  it("accepts dual-device L2 Pass without marketing Continuity Pass", () => {
    const artifact = {
      verdict: "Pass" as const,
      dualDeviceL2Pass: true,
      continuityPassClaimable: false,
    };
    expect(continuityDualDeviceL2Met(artifact)).toBe(true);
    expect(continuityPassMarketingClaimable(artifact)).toBe(false);
  });
});
