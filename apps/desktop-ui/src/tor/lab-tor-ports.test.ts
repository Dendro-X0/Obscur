import { describe, expect, it } from "vitest";
import { createLabTorPorts } from "./lab-tor-ports";

describe("lab-tor-ports (R6d1)", () => {
  it("defaults off and never reports ready", () => {
    const ports = createLabTorPorts({ profileId: `tor-lab-${Date.now()}` });
    expect(ports.getPreference()).toBe("off");
    expect(ports.getStatus().honesty.badge).toBe("off");
    expect(ports.getStatus().honesty.torVerifiedClaimed).toBe(false);

    const on = ports.setPreference("on");
    expect(on.preference).toBe("on");
    expect(on.phase).toBe("unavailable");
    expect(on.honesty.badge).toBe("unavailable");
    expect(on.honesty.label).toContain("unavailable");

    const off = ports.setPreference("off");
    expect(off.honesty.badge).toBe("off");
  });

  it("stores bridges without claiming Verified", () => {
    const ports = createLabTorPorts({ profileId: `tor-lab-bridges-${Date.now()}` });
    const next = ports.setBridges({
      useBridges: true,
      lines: ["Bridge obfs4 1.2.3.4:443 fingerprint"],
    });
    expect(next.useBridges).toBe(true);
    expect(ports.getBridges().lines).toHaveLength(1);
    expect(ports.getStatus().honesty.torVerifiedClaimed).toBe(false);
  });
});
