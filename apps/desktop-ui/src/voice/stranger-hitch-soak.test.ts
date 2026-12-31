import { describe, expect, it } from "vitest";
import { runStrangerHitchCarrierSoak } from "./stranger-hitch-soak";

describe("R5f stranger hitch carrier soak", () => {
  it("deliver mailbox hitch → Pass · strangerHitchClaimable · conference false", async () => {
    const result = await runStrangerHitchCarrierSoak();
    expect(result.ok).toBe(true);
    expect(result.classification).toBe("Pass");
    expect(result.carrierPathUsed).toBe(true);
    expect(result.labBusNotUsed).toBe(true);
    expect(result.hostHasRemoteMedia).toBe(true);
    expect(result.joinerHasRemoteMedia).toBe(true);
    expect(result.strangerHitchClaimable).toBe(true);
    expect(result.readiness.strangerHitchClaimable).toBe(true);
    expect(result.readiness.conferenceClaimable).toBe(false);
    expect(result.readiness.honesty).toContain("stranger hitch Pass");
    expect(result.readiness.honesty).toContain("conference not claimed");
  });
});
