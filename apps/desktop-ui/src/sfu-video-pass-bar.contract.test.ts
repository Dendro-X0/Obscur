import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { runConferenceSfuVideoWireSoak } from "./voice/conference-sfu-video-wire";
import {
  SFU_VIDEO_PASS_BAR,
  SFU_VIDEO_PASS_BAR_CAMERA_L3,
  SFU_VIDEO_PASS_BAR_CLAIMABLE,
  SFU_VIDEO_PASS_BAR_E2EE,
  SFU_VIDEO_PASS_BAR_LIVE_OPERATOR_L3,
  SFU_VIDEO_PASS_BAR_MULTIPARTY_SYNC,
  SFU_VIDEO_PASS_BAR_NAMED_ASK,
  SFU_VIDEO_PASS_BAR_OWNER,
  SFU_VIDEO_PASS_BAR_PROOF_GATE,
  SFU_VIDEO_PASS_BAR_TIP_RETAINED,
} from "./sfu-video-pass-bar";
import {
  SFU_VIDEO_PASS_CLAIMABLE,
  SFU_VIDEO_PRODUCT_PATH_TIP,
} from "./sfu-video-product-path-tip";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("SFU video Pass bar", () => {
  it("pins design · Pass Incomplete · claimable false", () => {
    const design = readText("specs/backend/sfu-video-pass-bar-design-2026-12.md");
    const frontend = readText("docs/frontend-spec-sfu-video-pass-bar.md");
    expect(design).toContain("SFU video Pass bar");
    expect(design).toContain("sfuVideoClaimable=false");
    expect(design).toContain("Pass Incomplete");
    expect(design).toContain("L3");
    expect(design).toContain("sfuVideoClaimable=false");
    expect(design).not.toContain("sfuVideoClaimable=true");
    expect(frontend).toContain("verify:sfu-video-pass-bar");
    expect(SFU_VIDEO_PASS_BAR).toBe(true);
    expect(SFU_VIDEO_PASS_BAR_TIP_RETAINED).toBe(true);
    expect(SFU_VIDEO_PRODUCT_PATH_TIP).toBe(true);
    expect(SFU_VIDEO_PASS_BAR_CLAIMABLE).toBe(false);
    expect(SFU_VIDEO_PASS_CLAIMABLE).toBe(false);
    expect(SFU_VIDEO_PASS_BAR_CAMERA_L3).toBe(false);
    expect(SFU_VIDEO_PASS_BAR_E2EE).toBe(false);
    expect(SFU_VIDEO_PASS_BAR_MULTIPARTY_SYNC).toBe(false);
    expect(SFU_VIDEO_PASS_BAR_LIVE_OPERATOR_L3).toBe(false);
    expect(SFU_VIDEO_PASS_BAR_NAMED_ASK).toBe("SFU video");
    expect(SFU_VIDEO_PASS_BAR_PROOF_GATE).toBe("verify:sfu-video-pass-bar");
    expect(SFU_VIDEO_PASS_BAR_OWNER).toContain("SfuHonestyPanel");
  });

  it("panel honesty · lab soak claimable false · checkpoint · no MainShell", () => {
    const panel = readText("apps/desktop-ui/src/voice/SfuHonestyPanel.tsx");
    expect(panel).toContain("SFU video Pass bar");
    expect(panel).toContain("Pass claim Incomplete");
    expect(panel).toContain("sfuVideoClaimable false");
    expect(panel).toContain("≠ invent SFU video Pass");
    expect(panel).toContain('data-sfu-video-claimable="false"');
    expect(panel).not.toMatch(/from ["']@\/app\/features/);

    const soak = runConferenceSfuVideoWireSoak();
    expect(soak.ok).toBe(true);
    expect(soak.videoSessionReady).toBe(true);
    expect(soak.sfuVideoClaimable).toBe(false);

    const checkpoint =
      "docs/handoffs/session-checkpoint-2026-12-03-sfu-video-pass-bar.md";
    expect(existsSync(join(REPO_ROOT, checkpoint))).toBe(true);
    const ck = readText(checkpoint);
    expect(ck).toContain("Landed");
    expect(ck).toContain("sfuVideoClaimable");
    expect(ck).toContain("Incomplete");

    const tipCk = readText(
      "docs/handoffs/session-checkpoint-2026-12-02-sfu-video-tip.md",
    );
    expect(tipCk).toContain("Landed");

    const uiPkg = readText("apps/desktop-ui/package.json");
    const rootPkg = readText("package.json");
    expect(uiPkg).toContain("verify:sfu-video-pass-bar");
    expect(rootPkg).toContain("verify:sfu-video-pass-bar");
  });
});
