import { describe, expect, it } from "vitest";
import {
  describeContinuityPeerGrantHonesty,
  describeContinuityPeerPairingHonesty,
  describeContinuityPairingHonesty,
} from "./continuity-peer-pairing-honesty";

describe("C1 continuity peer/pairing honesty · ≠ Continuity Pass invent", () => {
  it("pairing honesty · no session", () => {
    const line = describeContinuityPairingHonesty({
      peerGrantCount: 0,
      activePairingSessionId: null,
    });
    expect(line).toContain("no active pair session");
    expect(line).toContain("≠ Continuity Pass");
    expect(line).toContain("≠ live sync");
  });

  it("peer grant honesty · count", () => {
    const line = describeContinuityPeerGrantHonesty({
      peerGrantCount: 2,
      activePairingSessionId: null,
    });
    expect(line).toContain("2 local");
    expect(line).toContain("≠ Soft L3 invent");
  });

  it("combined helper", () => {
    const both = describeContinuityPeerPairingHonesty({
      peerGrantCount: 1,
      activePairingSessionId: "abcdef12-session",
    });
    expect(both.pairing).toContain("abcdef12");
    expect(both.peerGrant).toContain("1 local");
  });
});
