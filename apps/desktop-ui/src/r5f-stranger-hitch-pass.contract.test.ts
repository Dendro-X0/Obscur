import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { evaluateMediaPartialReadiness, remasterMediaPartialReadinessInput } from "./voice/media-partial-readiness";
import { strangerHitchPassProven } from "./voice/stranger-hitch-artifact";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("R5f stranger hitch Pass contract", () => {
  it("design locks carrier deliver · not lab bus alone · conference not claimed", () => {
    const design = readText("specs/backend/r5f-stranger-hitch-pass-design-2026-11.md");
    expect(design).toContain("stranger hitch Pass");
    expect(design).toContain("deliver");
    expect(design).toMatch(/lab bus/i);
    expect(design).toContain("conference");
  });

  it("artifact Pass + readiness → strangerHitchClaimable · conference false", () => {
    expect(strangerHitchPassProven()).toBe(true);
    const readiness = evaluateMediaPartialReadiness(
      remasterMediaPartialReadinessInput({
        hasStrangerHitchCarrier: true,
        hasCameraUsable: true,
        hasCameraDevicePresent: true,
      }),
    );
    expect(readiness.strangerHitchClaimable).toBe(true);
    expect(readiness.conferenceClaimable).toBe(false);
    expect(readiness.criteria.find((row) => row.id === "peer_hitch_loopback")?.state).toBe("met");
    expect(readiness.honesty).toContain("stranger hitch Pass");
  });
});
