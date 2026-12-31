/**
 * AVP1a — AV Pass · umbrella stamped · AV_CLAIMABLE true · R5e retained · invent fences.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { CONSENT_GATES_POLISH_WAVE1_AV_PASS } from "./consent-gates-polish-wave1";
import {
  AV_CLAIMABLE,
  AV_PASS_INVENT,
  AVP1,
  AVP1_ASK_ENV,
  AVP1_CG1_AS_PASS,
  AVP1_CONFERENCE_PASS,
  AVP1_GA_CLAIMABLE,
  AVP1_MAIN_SHELL_DUMP,
  AVP1_NAMED_ASK,
  AVP1_OWNER,
  AVP1_PROOF_GATE,
  AVP1_RESOAK,
  AVP1_RETAINED_TIPS,
  AVP1_SFU_VIDEO_PASS,
  AVP1_STAMP,
  AVP1_SURFACES,
  AVP1A_OBSERVED,
  classifyAvp1Readiness,
} from "./av-pass";
import { p2CameraUsablePassProven } from "./voice/p2-camera-usable-artifact";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("AVP1 · AV Pass · umbrella stamped · claimable true", () => {
  it("pins design · frontend · stamp · R5e/P2 retained · CG1 ≠ Pass source", () => {
    const design = "specs/backend/av-pass-design-2026-12.md";
    const spec = "docs/frontend-spec-av-pass.md";
    const tip = "docs/handoffs/session-checkpoint-2026-12-12-av-pass.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(design)).toContain("AVP1");
    expect(readText(design)).toContain("AV_CLAIMABLE");
    expect(readText(design)).toContain("Blocked (dual_profile_proof)");
    expect(readText(design)).toContain("Umbrella AV Pass stamped");
    expect(readText(design)).toContain("AVP1a");
    expect(readText(design)).toContain("AVP1b");
    expect(readText(spec)).toContain("verify:avp1");
    expect(readText(tip)).toContain("Umbrella AV Pass stamped");
    expect(readText(tip)).toContain("AV_CLAIMABLE");
    expect(readText(tip)).toContain("true");

    expect(AVP1).toBe(true);
    expect(AV_PASS_INVENT).toBe(false);
    expect(AV_CLAIMABLE).toBe(true);
    expect(AVP1_CG1_AS_PASS).toBe(false);
    expect(AVP1_SFU_VIDEO_PASS).toBe(false);
    expect(AVP1_CONFERENCE_PASS).toBe(false);
    expect(AVP1_ASK_ENV).toBe(false);
    expect(AVP1_RESOAK).toBe(false);
    expect(AVP1_GA_CLAIMABLE).toBe(false);
    expect(AVP1_MAIN_SHELL_DUMP).toBe(false);
    expect(CONSENT_GATES_POLISH_WAVE1_AV_PASS).toBe(false);
    expect(AVP1_NAMED_ASK).toBe("AV Pass");
    expect(AVP1_PROOF_GATE).toBe("verify:avp1");
    expect(AVP1_STAMP).toBe("avp1a");
    expect(AVP1_OWNER).toContain("media-partial-readiness.ts");
    expect([...AVP1_SURFACES]).toEqual([
      "av-pass",
      "AV_CLAIMABLE",
      "videoUsableClaimable",
      "r5e-video-usable-pass",
    ]);

    for (const retained of AVP1_RETAINED_TIPS) {
      expect(existsSync(join(REPO_ROOT, retained))).toBe(true);
    }
    expect(readText(AVP1_RETAINED_TIPS[0])).toMatch(/Pass|video usable/);
    expect(p2CameraUsablePassProven()).toBe(true);
  });

  it("readiness classifier Pass after AVP1c soak + stamp · invent fences hold", () => {
    const observed = classifyAvp1Readiness(AVP1A_OBSERVED);
    expect(observed.classification).toBe("Pass");
    expect(observed.blockReason).toBe("none");
    expect(observed.avClaimable).toBe(true);
    expect(observed.r5eVideoUsableRetained).toBe(true);
    expect(observed.dualProfileAvSoakReady).toBe(true);
    expect(observed.detail).toContain("R5e");

    const inventFence = classifyAvp1Readiness({
      r5eVideoUsableRetained: false,
      dualProfileAvSoakReady: false,
      sfuVideoClaimable: false,
      conferenceClaimable: false,
    });
    expect(inventFence.classification).toBe("Blocked");
    expect(inventFence.blockReason).toBe("invent_fence");
    expect(inventFence.avClaimable).toBe(false);

    const sfu = classifyAvp1Readiness({
      r5eVideoUsableRetained: true,
      dualProfileAvSoakReady: true,
      sfuVideoClaimable: true,
      conferenceClaimable: false,
    });
    expect(sfu.classification).toBe("Blocked");
    expect(sfu.blockReason).toBe("sfu");
    expect(sfu.avClaimable).toBe(false);

    const conference = classifyAvp1Readiness({
      r5eVideoUsableRetained: true,
      dualProfileAvSoakReady: true,
      sfuVideoClaimable: false,
      conferenceClaimable: true,
    });
    expect(conference.classification).toBe("Blocked");
    expect(conference.blockReason).toBe("conference");
    expect(conference.avClaimable).toBe(false);

    const readyUnpaid = classifyAvp1Readiness({
      r5eVideoUsableRetained: true,
      dualProfileAvSoakReady: true,
      sfuVideoClaimable: false,
      conferenceClaimable: false,
      umbrellaClaimable: false,
    });
    expect(readyUnpaid.classification).toBe("Ready");
    expect(readyUnpaid.blockReason).toBe("none");
    expect(readyUnpaid.avClaimable).toBe(false);
  });
});
