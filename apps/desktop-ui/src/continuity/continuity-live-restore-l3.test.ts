import { describe, expect, it } from "vitest";
import {
  continuityLiveL3MarketingClaimable,
  continuityLiveRestoreL3Met,
} from "./continuity-live-restore-l3";
import {
  evaluateContinuityLiveRestoreL3Readiness,
  remasterContinuityLiveRestoreL3ReadinessInput,
} from "./continuity-live-restore-l3-readiness";

describe("continuity-live-restore-l3 (M4b)", () => {
  it("refuses Blocked/Partial/missing", () => {
    expect(continuityLiveRestoreL3Met(null)).toBe(false);
    expect(continuityLiveRestoreL3Met({ verdict: "Blocked", liveRestoreL3Pass: false })).toBe(false);
    expect(continuityLiveRestoreL3Met({ verdict: "Pass", liveRestoreL3Pass: false })).toBe(false);
  });

  it("accepts L3 Pass without marketing until named ask", () => {
    const artifact = {
      verdict: "Pass" as const,
      liveRestoreL3Pass: true,
      continuityLiveL3Claimable: false,
      carrierFile: true,
      carrierM4Transfer: true,
    };
    expect(continuityLiveRestoreL3Met(artifact)).toBe(true);
    expect(continuityLiveL3MarketingClaimable(artifact)).toBe(false);
    expect(continuityLiveL3MarketingClaimable({
      ...artifact,
      continuityLiveL3Claimable: true,
    })).toBe(true);
  });

  it("remaster defaults leave live_restore_l3 owed", () => {
    const readiness = evaluateContinuityLiveRestoreL3Readiness(
      remasterContinuityLiveRestoreL3ReadinessInput(),
    );
    expect(readiness.liveL3Ready).toBe(false);
    expect(readiness.criteria.find((c) => c.id === "live_restore_l3")?.state).toBe("owed");
    expect(readiness.criteria.find((c) => c.id === "honesty_not_delta")?.state).toBe("met");
  });
});
