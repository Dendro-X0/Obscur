import { describe, expect, it } from "vitest";
import { readStrangerHitchArtifact, strangerHitchPassProven } from "./stranger-hitch-artifact";

describe("R5f stranger hitch artifact", () => {
  it("latest soak Pass proves stranger hitch · lab bus unused", () => {
    const row = readStrangerHitchArtifact();
    expect(row.present).toBe(true);
    expect(row.ok).toBe(true);
    expect(row.strangerHitchClaimable).toBe(true);
    expect(row.carrierPathUsed).toBe(true);
    expect(row.labBusNotUsed).toBe(true);
    expect(strangerHitchPassProven()).toBe(true);
  });
});
