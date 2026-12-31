import { describe, expect, it } from "vitest";
import { runConferenceThreePeerMeshSoak } from "./conference-mesh-soak";

describe("R5g conference three-peer mesh soak", () => {
  it("3 pairwise deliver hitches → conferenceClaimable · SFU not claimed", async () => {
    const result = await runConferenceThreePeerMeshSoak();
    expect(result.ok).toBe(true);
    expect(result.classification).toBe("Pass");
    expect(result.memberCount).toBe(3);
    expect(result.pairwiseLegsOk).toBe(3);
    expect(result.conferenceClaimable).toBe(true);
    expect(result.readiness.conferenceClaimable).toBe(true);
    expect(result.detail).toContain("Conference Pass");
    expect(result.detail).toMatch(/SFU video/i);
  });
});
