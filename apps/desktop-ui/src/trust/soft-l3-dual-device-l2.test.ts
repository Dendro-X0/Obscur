import { describe, expect, it } from "vitest";
import {
  softL3ContactDualDeviceMeshL2Met,
  softL3ContactMarketingClaimable,
  softL3DualDeviceMeshL2Met,
  softL3FixedMarketingClaimable,
  softL3LocalContactL2Met,
  softL3LocalPeerDemoteL2Met,
} from "./soft-l3-dual-device-l2";

describe("soft-l3-dual-device-l2 (R9c / Soft L3 contact)", () => {
  it("separates local Pass from mesh Fixed/contact bars", () => {
    expect(softL3LocalPeerDemoteL2Met({
      verdict: "LocalPass",
      localPeerDemoteL2Pass: true,
    })).toBe(true);
    expect(softL3LocalContactL2Met({
      verdict: "LocalPass",
      localSoftL3ContactL2Pass: true,
    })).toBe(true);
    expect(softL3DualDeviceMeshL2Met({
      verdict: "LocalPass",
      localPeerDemoteL2Pass: true,
      dualDeviceSoftL3L2Pass: false,
    })).toBe(false);
    expect(softL3FixedMarketingClaimable({
      verdict: "Pass",
      dualDeviceSoftL3L2Pass: true,
      softL3FixedClaimable: false,
    })).toBe(false);
    expect(softL3FixedMarketingClaimable({
      verdict: "Pass",
      dualDeviceSoftL3L2Pass: true,
      softL3FixedClaimable: true,
    })).toBe(true);
    expect(softL3ContactDualDeviceMeshL2Met({
      verdict: "Pass",
      softL3ContactDualDeviceL2Pass: true,
    })).toBe(true);
    expect(softL3ContactMarketingClaimable({
      verdict: "Pass",
      softL3ContactDualDeviceL2Pass: true,
      softL3ContactClaimable: false,
    })).toBe(false);
    expect(softL3ContactMarketingClaimable({
      verdict: "Pass",
      softL3ContactDualDeviceL2Pass: true,
      softL3ContactClaimable: true,
    })).toBe(true);
  });
});
