import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  CAMERA_LIVE_SFU_L3_NAMED_ASK,
  CAMERA_LIVE_SFU_L3_PASS_CLAIMABLE,
  CAMERA_LIVE_SFU_L3_PATH_WIRED,
  CAMERA_LIVE_SFU_L3_PROOF_GATE,
  CAMERA_LIVE_SFU_L3_SFU_VIDEO_CLAIMABLE,
  CAMERA_LIVE_SFU_L3_TIP,
  CAMERA_LIVE_SFU_L3_OWNER,
} from "./camera-live-sfu-l3-tip";
import { SFU_VIDEO_PASS_BAR_CLAIMABLE } from "./sfu-video-pass-bar";
import { evaluateSfuL3CameraLiveReadiness } from "./voice/sfu-l3-camera-live-readiness";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("camera/live SFU L3 tip", () => {
  it("pins design · path wired · claimable false", () => {
    const design = readText("specs/backend/camera-live-sfu-l3-tip-design-2026-12.md");
    const frontend = readText("docs/frontend-spec-camera-live-sfu-l3-tip.md");
    expect(design).toContain("camera/live SFU L3");
    expect(design).toContain("sfuVideoClaimable=false");
    expect(design).not.toContain("sfuVideoClaimable=true");
    expect(frontend).toContain("verify:camera-live-sfu-l3-tip");
    expect(CAMERA_LIVE_SFU_L3_TIP).toBe(true);
    expect(CAMERA_LIVE_SFU_L3_PATH_WIRED).toBe(true);
    expect(CAMERA_LIVE_SFU_L3_PASS_CLAIMABLE).toBe(false);
    expect(CAMERA_LIVE_SFU_L3_SFU_VIDEO_CLAIMABLE).toBe(false);
    expect(SFU_VIDEO_PASS_BAR_CLAIMABLE).toBe(false);
    expect(CAMERA_LIVE_SFU_L3_NAMED_ASK).toBe("camera/live SFU L3");
    expect(CAMERA_LIVE_SFU_L3_PROOF_GATE).toBe("verify:camera-live-sfu-l3-tip");
    expect(CAMERA_LIVE_SFU_L3_OWNER).toContain("SfuHonestyPanel");
  });

  it("panel honesty · readiness Landed ≠ Pass · checkpoint", () => {
    const panel = readText("apps/desktop-ui/src/voice/SfuHonestyPanel.tsx");
    expect(panel).toContain("camera/live SFU L3 tip");
    expect(panel).toContain("sfu-l3-camera-live-prove");
    expect(panel).toContain("sfuVideoClaimable false");
    expect(panel).toContain("≠ invent SFU video Pass");
    expect(panel).toContain('data-sfu-video-claimable="false"');
    expect(panel).toContain('data-sfu-l3-pass-claimable="false"');
    expect(panel).not.toMatch(/from ["']@\/app\/features/);

    const landed = evaluateSfuL3CameraLiveReadiness({
      cameraAcquireOk: true,
      liveOperatorOk: true,
      labOnlyOperator: false,
      operatorUrlPresent: true,
      videoSessionReady: true,
      liveProbeBlocked: false,
    });
    expect(landed.classification).toBe("Landed");
    expect(landed.sfuVideoClaimable).toBe(false);

    const checkpoint =
      "docs/handoffs/session-checkpoint-2026-12-03-camera-live-sfu-l3-tip.md";
    expect(existsSync(join(REPO_ROOT, checkpoint))).toBe(true);
    const ck = readText(checkpoint);
    expect(ck).toContain("Landed");
    expect(ck).toContain("sfuVideoClaimable");
    expect(ck).toContain("Incomplete");

    const uiPkg = readText("apps/desktop-ui/package.json");
    const rootPkg = readText("package.json");
    expect(uiPkg).toContain("verify:camera-live-sfu-l3-tip");
    expect(rootPkg).toContain("verify:camera-live-sfu-l3-tip");
  });
});
