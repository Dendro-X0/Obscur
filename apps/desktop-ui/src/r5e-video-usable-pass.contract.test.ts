import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { evaluateMediaPartialReadiness, remasterMediaPartialReadinessInput } from "./voice/media-partial-readiness";
import { p2CameraUsablePassProven } from "./voice/p2-camera-usable-artifact";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("R5e 1:1 video usable Pass contract", () => {
  it("design locks Pass from P2 camera · conference not claimed", () => {
    const design = readText("specs/backend/r5e-video-usable-pass-close-design-2026-11.md");
    expect(design).toContain("video usable Pass");
    expect(design).toContain("P2");
    expect(design).toContain("conference");
    expect(design).toMatch(/stranger hitch/);
  });

  it("P2 artifact Pass + readiness → videoUsableClaimable · conference false", () => {
    expect(p2CameraUsablePassProven()).toBe(true);
    const readiness = evaluateMediaPartialReadiness(
      remasterMediaPartialReadinessInput({
        hasCameraUsable: true,
        hasCameraDevicePresent: true,
      }),
    );
    expect(readiness.videoUsableClaimable).toBe(true);
    expect(readiness.conferenceClaimable).toBe(false);
    expect(readiness.honesty).toContain("1:1 video usable Pass");
  });
});
