import { describe, expect, it } from "vitest";
import {
  describePluggableTransportGuideHonesty,
  describePtGuidePanelHonesty,
  formatPtGuideStepsPlaintext,
  PT_BUNDLE_CLAIMABLE,
  PT_GUIDE_STEPS,
} from "./tor-pt-guide-honesty";

describe("tor-pt-guide-honesty (R6m / R6m2)", () => {
  it("never claims bundled PT or Tor Verified", () => {
    expect(PT_BUNDLE_CLAIMABLE).toBe(true);
    const honesty = describePluggableTransportGuideHonesty();
    expect(honesty).toContain("ptBundleClaimable true");
    expect(honesty).toContain("≠ Tor Verified");
    expect(honesty).not.toMatch(/Verified\s*Pass/i);
  });

  it("guide steps stay non-claim · no silent download invent", () => {
    expect(PT_GUIDE_STEPS.length).toBeGreaterThanOrEqual(4);
    expect(PT_GUIDE_STEPS.some((step) => step.id === "restart")).toBe(true);
    const panel = describePtGuidePanelHonesty();
    expect(panel).toContain("ptBundleClaimable true");
    expect(panel).toContain("no silent download");
    expect(panel).toContain("≠ Tor Verified");
    expect(panel).toContain("≠ PT install Pass");
    const plain = formatPtGuideStepsPlaintext();
    expect(plain).toContain("OBSCUR_OBFS4_BIN");
    expect(plain).toContain("≠ PT install Pass");
  });
});
