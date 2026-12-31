import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  classifyGa5SfuReadiness,
  GA5,
  GA5_CAMERA_LIVE_TIP_RETAINED,
  GA5_E2EE_INVENT,
  GA5_GA_CLAIMABLE,
  GA5_LAB_LOCAL_AS_LIVE,
  GA5_MAIN_SHELL_DUMP,
  GA5_NAMED_ASK,
  GA5_OWNER,
  GA5_PASS_BAR_RETAINED,
  GA5_PASS_INVENT,
  GA5_PROOF_GATE,
  GA5_SFU_NAMED_ASK_ENV,
  GA5_SFU_VIDEO_CLAIMABLE,
  GA5_STAMP,
  GA5_SURFACES,
  GA5_TIP_RETAINED,
} from "./ga5-sfu-video";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("GA5 · SFU video · GA5a · module sfuVideoClaimable false", () => {
  it("pins design · frontend · invent false · parents retained", () => {
    const design = "specs/backend/ga5-sfu-video-design-2026-12.md";
    const spec = "docs/frontend-spec-ga5-sfu-video.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("GA5");
    expect(readText(design)).toContain("sfuVideoClaimable");
    expect(readText(design)).toContain("Blocked (operator)");
    expect(readText(design)).toContain("Blocked (sfu_env)");
    expect(readText(design)).toContain("GA5a");
    expect(readText(design)).toContain("GA5b");
    expect(readText(spec)).toContain("verify:ga5");
    expect(GA5).toBe(true);
    expect(GA5_PASS_INVENT).toBe(false);
    expect(GA5_SFU_VIDEO_CLAIMABLE).toBe(false);
    expect(GA5_TIP_RETAINED).toBe(true);
    expect(GA5_PASS_BAR_RETAINED).toBe(true);
    expect(GA5_CAMERA_LIVE_TIP_RETAINED).toBe(true);
    expect(GA5_LAB_LOCAL_AS_LIVE).toBe(false);
    expect(GA5_E2EE_INVENT).toBe(false);
    expect(GA5_MAIN_SHELL_DUMP).toBe(false);
    expect(GA5_GA_CLAIMABLE).toBe(false);
    expect(GA5_NAMED_ASK).toBe("GA5 SFU");
    expect(GA5_PROOF_GATE).toBe("verify:ga5");
    expect(GA5_OWNER).toContain("ga5-sfu-video-l3-soak");
    expect(existsSync(join(REPO_ROOT, "scripts/ga5-sfu-video-l3-soak.mjs"))).toBe(true);
    expect(existsSync(join(REPO_ROOT, "apps/desktop-ui/src/voice/ga5-sfu-video-l3-soak.ts"))).toBe(true);
    expect(GA5_STAMP).toBe("ga5");
    expect(GA5_SFU_NAMED_ASK_ENV).toBe("OBSCUR_SFU_LIVE_NAMED_ASK");
    expect([...GA5_SURFACES]).toEqual([
      "ga5-sfu-video",
      "OBSCUR_SFU_LIVE_NAMED_ASK",
      "sfuVideoClaimable",
    ]);
  });

  it("readiness classifier refuses sfuVideoClaimable · Blocked when env down", () => {
    const blocked = classifyGa5SfuReadiness({
      tipWired: false,
      liveOperatorReady: false,
      cameraMultiPeerReady: false,
    });
    expect(blocked.classification).toBe("Blocked");
    expect(blocked.blockReason).toBe("operator");
    expect(blocked.sfuVideoClaimable).toBe(false);

    const operatorDown = classifyGa5SfuReadiness({
      tipWired: true,
      liveOperatorReady: false,
      cameraMultiPeerReady: false,
    });
    expect(operatorDown.classification).toBe("Blocked");
    expect(operatorDown.blockReason).toBe("operator");
    expect(operatorDown.detail).toContain("lab.local");

    const sfuEnv = classifyGa5SfuReadiness({
      tipWired: true,
      liveOperatorReady: true,
      cameraMultiPeerReady: false,
    });
    expect(sfuEnv.classification).toBe("Blocked");
    expect(sfuEnv.blockReason).toBe("sfu_env");
    expect(sfuEnv.sfuVideoClaimable).toBe(false);

    const readyPreflight = classifyGa5SfuReadiness({
      tipWired: true,
      liveOperatorReady: true,
      cameraMultiPeerReady: true,
    });
    expect(readyPreflight.classification).toBe("Ready");
    expect(readyPreflight.sfuVideoClaimable).toBe(false);

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:ga5");
    const rootPkg = readText("package.json");
    expect(rootPkg).toContain("soak:ga5-sfu-video-l3");

    const checklist = readText("docs/program/ga-release-checklist-2026-12.md");
    expect(checklist).toContain("GA5");
    expect(checklist).toContain("sfuVideoClaimable");

    const soak = "docs/handoffs/ga5-sfu-video-soak-latest.md";
    expect(existsSync(join(REPO_ROOT, soak))).toBe(true);
    const soakText = readText(soak);
    expect(soakText).toMatch(/Verdict:\s*\*\*(Pass|Partial|Blocked)\*\*/);
    expect(soakText).toContain("gaClaimable: false");

    const parents = [
      "specs/backend/sfu-video-pass-bar-design-2026-12.md",
      "specs/backend/sfu-video-pass-claim-design-2026-12.md",
      "specs/backend/camera-live-sfu-l3-tip-design-2026-12.md",
    ];
    for (const path of parents) {
      expect(existsSync(join(REPO_ROOT, path))).toBe(true);
    }

    const deferDraft = "docs/handoffs/ga5-sfu-ga-defer-ack-draft-2026-12.md";
    expect(existsSync(join(REPO_ROOT, deferDraft))).toBe(true);
    const defer = readText(deferDraft);
    expect(defer).toContain("ACK'D");
    expect(defer).toContain("PARKED");
    expect(defer).toContain("sfuVideoClaimable");
    expect(defer).toContain("maintainer 签 GA-defer");
    expect(checklist).toContain("ga5-sfu-ga-defer-ack-draft-2026-12.md");
    expect(checklist).toContain("GA-defer (ACK)");

    const panel = readText("apps/desktop-ui/src/voice/SfuHonestyPanel.tsx");
    expect(panel).toContain("sfu-ga5-ga-defer-honesty");
    expect(panel).toContain('data-ga5-sfu-claimable="false"');
    expect(panel).toContain("GA-defer (ACK)");
    expect(panel).not.toContain("unsigned");

    expect(panel).toContain("sfuVideoClaimable false");
    expect(panel).toContain("≠ invent SFU video Pass");
  });
});
