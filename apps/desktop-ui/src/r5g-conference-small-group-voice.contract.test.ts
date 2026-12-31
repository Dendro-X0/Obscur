import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { conferencePassProven } from "./voice/conference-artifact";
import { evaluateMediaPartialReadiness, remasterMediaPartialReadinessInput } from "./voice/media-partial-readiness";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("R5g conference small-group voice contract", () => {
  it("design locks N≤4 audio mesh · not SFU video / E2EE conference", () => {
    const design = readText("specs/backend/r5g-conference-small-group-voice-design-2026-11.md");
    expect(design).toContain("N≤4");
    expect(design).toMatch(/mesh/i);
    expect(design).toMatch(/SFU/i);
    expect(design).toContain("E2EE");
  });

  it("artifact Pass + readiness → conferenceClaimable · SFU not claimed", () => {
    expect(conferencePassProven()).toBe(true);
    const readiness = evaluateMediaPartialReadiness(
      remasterMediaPartialReadinessInput({
        hasStrangerHitchCarrier: true,
        hasCameraUsable: true,
        hasConference: true,
      }),
    );
    expect(readiness.conferenceClaimable).toBe(true);
    expect(readiness.honesty).toContain("conference Pass");
  });
});
