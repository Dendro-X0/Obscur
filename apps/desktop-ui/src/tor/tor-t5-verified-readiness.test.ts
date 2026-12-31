import { describe, expect, it } from "vitest";
import {
  CURRENT_T5_CONTINUE_EVIDENCE,
  CURRENT_T5_DESKTOP_ABC_EVIDENCE,
  CURRENT_T5_PACKAGED_ABC_EVIDENCE,
  CURRENT_T5_UNPARK_EVIDENCE,
  evaluateTorT5VerifiedReadiness,
} from "./tor-t5-verified-readiness";

describe("tor-t5-verified-readiness (T5 A+B+C)", () => {
  it("current continue evidence stays Blocked · not claimable", () => {
    const result = evaluateTorT5VerifiedReadiness(CURRENT_T5_CONTINUE_EVIDENCE);
    expect(result.classification).toBe("Blocked");
    expect(result.torVerifiedClaimable).toBe(false);
    expect(result.detail).toContain("≠ invent Tor Verified");
  });

  it("unpark evidence stays Incomplete · not claimable", () => {
    const result = evaluateTorT5VerifiedReadiness(CURRENT_T5_UNPARK_EVIDENCE);
    expect(result.classification).toBe("Blocked");
    expect(result.torVerifiedClaimable).toBe(false);
    expect(result.cPass).toBe(false);
  });

  it("desktop ABC evidence stays Blocked · not claimable", () => {
    const result = evaluateTorT5VerifiedReadiness(CURRENT_T5_DESKTOP_ABC_EVIDENCE);
    expect(result.classification).toBe("Blocked");
    expect(result.torVerifiedClaimable).toBe(false);
  });

  it("packaged ABC evidence is Pass · claimable after onion sticky", () => {
    const result = evaluateTorT5VerifiedReadiness(CURRENT_T5_PACKAGED_ABC_EVIDENCE);
    expect(result.classification).toBe("Pass");
    expect(result.torVerifiedClaimable).toBe(true);
    expect(result.cPass).toBe(true);
  });

  it("lab sticky alone never unlocks Verified", () => {
    const result = evaluateTorT5VerifiedReadiness({
      aHonesty: "Pass",
      bClearnetOff: "Pass",
      cStickyOpen: "Pass",
      cPath: "lab",
    });
    expect(result.cPass).toBe(false);
    expect(result.torVerifiedClaimable).toBe(false);
    expect(result.classification).toBe("Incomplete");
  });

  it("A+B+C onion Pass is the only claimable path", () => {
    const result = evaluateTorT5VerifiedReadiness({
      aHonesty: "Pass",
      bClearnetOff: "Pass",
      cStickyOpen: "Pass",
      cPath: "onion",
    });
    expect(result.torVerifiedClaimable).toBe(true);
    expect(result.classification).toBe("Pass");
  });
});
