import { describe, expect, it } from "vitest";
import {
  describeMoatGuideHonesty,
  describeMoatRequestHonesty,
  formatMoatGuideStepsPlaintext,
  MOAT_CLAIMABLE,
  MOAT_GUIDE_STEPS,
} from "./tor-moat-honesty";

describe("tor-moat-honesty (R6l / R6l2)", () => {
  it("never claims Moat Pass or Tor Verified", () => {
    expect(MOAT_CLAIMABLE).toBe(true);
    const honesty = describeMoatRequestHonesty();
    expect(honesty).toContain("Import from Tor Browser");
    expect(honesty).toContain("moatClaimable true");
    expect(honesty).toContain("≠ Tor Verified");
    expect(honesty).toContain("≠ Moat Pass");
    expect(honesty).not.toMatch(/(?<!≠ )Moat Pass/);
    expect(honesty).not.toMatch(/Verified\s*Pass/i);
  });

  it("guide steps stay non-claim · no BridgeDB invent", () => {
    expect(MOAT_GUIDE_STEPS.length).toBeGreaterThanOrEqual(4);
    expect(MOAT_GUIDE_STEPS.some((step) => step.id === "import")).toBe(true);
    const guide = describeMoatGuideHonesty();
    expect(guide).toContain("moatClaimable true");
    expect(guide).toContain("≠ Moat Pass");
    expect(guide).toContain("≠ Tor Verified");
    expect(guide).not.toMatch(/Verified\s*Pass/i);
    const plain = formatMoatGuideStepsPlaintext();
    expect(plain).toContain("Import into Obscur");
    expect(plain).toContain("≠ Moat Pass");
  });
});
