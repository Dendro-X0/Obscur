import { describe, expect, it } from "vitest";
import {
  evaluateContinuityPassReadiness,
  remasterContinuityPassReadinessInput,
} from "./continuity-pass-readiness";

describe("continuity pass readiness (R6a)", () => {
  it("remaster default: methods met · pairing + dual-device owed · not claimable", () => {
    const report = evaluateContinuityPassReadiness(remasterContinuityPassReadinessInput());
    expect(report.passClaimable).toBe(false);
    expect(report.criteria.find((c) => c.id === "methods_m1_file")?.state).toBe("met");
    expect(report.criteria.find((c) => c.id === "pairing_path")?.state).toBe("owed");
    expect(report.criteria.find((c) => c.id === "dual_device_l2")?.state).toBe("owed");
    expect(report.honesty).toContain("not claimed");
  });

  it("claimable only when all criteria met", () => {
    const report = evaluateContinuityPassReadiness(remasterContinuityPassReadinessInput({
      hasPairingPath: true,
      dualDeviceL2Pass: true,
    }));
    expect(report.passClaimable).toBe(true);
    expect(report.owedCount).toBe(0);
  });
});
