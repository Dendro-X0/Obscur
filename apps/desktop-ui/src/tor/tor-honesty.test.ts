import { describe, expect, it } from "vitest";
import { describeTorHonesty, resolveTorHonestyBadge } from "./tor-honesty";

describe("tor-honesty (R6d1)", () => {
  it("maps preference off → badge off", () => {
    expect(resolveTorHonestyBadge({ preference: "off", phase: "ready" })).toBe("off");
    const snap = describeTorHonesty({ preference: "off", phase: "stopped" });
    expect(snap.badge).toBe("off");
    expect(snap.torVerifiedClaimed).toBe(false);
    expect(snap.detail).toContain("≠ Tor Verified");
  });

  it("maps on + unavailable → unavailable (lab)", () => {
    expect(resolveTorHonestyBadge({ preference: "on", phase: "unavailable" })).toBe("unavailable");
    expect(resolveTorHonestyBadge({ preference: "on", phase: "starting" })).toBe("not_ready");
    expect(resolveTorHonestyBadge({ preference: "on", phase: "ready" })).toBe("ready");
    expect(resolveTorHonestyBadge({ preference: "on", phase: "error" })).toBe("error");
  });
});
