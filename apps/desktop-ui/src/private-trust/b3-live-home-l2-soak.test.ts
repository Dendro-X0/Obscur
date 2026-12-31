/**
 * K81 — B3 live home L2 soak · Soft L3 invent not claimed · B3 Pass not claimed.
 */
import { describe, expect, it } from "vitest";
import { runB3LiveHomeL2Soak } from "./b3-live-home-l2-soak";

describe("runB3LiveHomeL2Soak", () => {
  it("proves G1–G3 lab readiness and refuses B3 Pass", async () => {
    const result = await runB3LiveHomeL2Soak();
    expect(result.labReadinessOk).toBe(true);
    expect(result.ok).toBe(true);
    expect(result.classification).toBe("LabReadiness");
    expect(result.b3LiveHomePassClaimable).toBe(false);
    expect(result.matrix.g1SendOk).toBe(true);
    expect(result.matrix.g2PersistInboundOk).toBe(true);
    expect(result.matrix.g3HomeListOk).toBe(true);
    expect(result.matrix.g4NativeUnlockProven).toBe(false);
    expect(result.matrix.honestyNotB3Pass).toBe(true);
    expect(result.capturedEnvelope).toBeTruthy();
  });
});
