import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  SFU_VIDEO_PASS_CLAIM,
  SFU_VIDEO_PASS_CLAIMABLE_STAMP,
  SFU_VIDEO_PASS_CLAIM_CAMERA_L3,
  SFU_VIDEO_PASS_CLAIM_INCOMPLETE,
  SFU_VIDEO_PASS_CLAIM_LIVE_OPERATOR_L3,
  SFU_VIDEO_PASS_CLAIM_NAMED_ASK,
  SFU_VIDEO_PASS_CLAIM_OWNER,
  SFU_VIDEO_PASS_CLAIM_PROOF_GATE,
  SFU_VIDEO_PASS_CLAIM_REASON,
  SFU_VIDEO_PASS_CLAIM_REFUSED,
} from "./sfu-video-pass-claim";
import {
  SFU_VIDEO_PASS_BAR_CLAIMABLE,
  SFU_VIDEO_PASS_BAR_LIVE_OPERATOR_L3,
} from "./sfu-video-pass-bar";
import { SFU_VIDEO_PASS_CLAIMABLE } from "./sfu-video-product-path-tip";
import { CAMERA_LIVE_SFU_L3_PASS_CLAIMABLE } from "./camera-live-sfu-l3-tip";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("SFU video Pass claim", () => {
  it("pins design · Incomplete refuse · claimable false", () => {
    const design = readText("specs/backend/sfu-video-pass-claim-design-2026-12.md");
    const frontend = readText("docs/frontend-spec-sfu-video-pass-claim.md");
    expect(design).toContain("Pass claim");
    expect(design).toContain("Incomplete");
    expect(design).toContain("sfuVideoClaimable=false");
    expect(design).not.toContain("sfuVideoClaimable=true");
    expect(frontend).toContain("verify:sfu-video-pass-claim");
    expect(SFU_VIDEO_PASS_CLAIM).toBe(true);
    expect(SFU_VIDEO_PASS_CLAIM_INCOMPLETE).toBe(true);
    expect(SFU_VIDEO_PASS_CLAIM_REFUSED).toBe(true);
    expect(SFU_VIDEO_PASS_CLAIMABLE_STAMP).toBe(false);
    expect(SFU_VIDEO_PASS_CLAIMABLE).toBe(false);
    expect(SFU_VIDEO_PASS_BAR_CLAIMABLE).toBe(false);
    expect(CAMERA_LIVE_SFU_L3_PASS_CLAIMABLE).toBe(false);
    expect(SFU_VIDEO_PASS_CLAIM_CAMERA_L3).toBe(false);
    expect(SFU_VIDEO_PASS_CLAIM_LIVE_OPERATOR_L3).toBe(false);
    expect(SFU_VIDEO_PASS_BAR_LIVE_OPERATOR_L3).toBe(false);
    expect(SFU_VIDEO_PASS_CLAIM_NAMED_ASK).toBe("Pass claim");
    expect(SFU_VIDEO_PASS_CLAIM_PROOF_GATE).toBe("verify:sfu-video-pass-claim");
    expect(SFU_VIDEO_PASS_CLAIM_REASON).toContain("live operator");
    expect(SFU_VIDEO_PASS_CLAIM_OWNER).toContain("SfuHonestyPanel");
  });

  it("panel honesty · checkpoint · no MainShell", () => {
    const panel = readText("apps/desktop-ui/src/voice/SfuHonestyPanel.tsx");
    expect(panel).toContain("Pass claim Incomplete");
    expect(panel).toContain("sfu-video-pass-claim");
    expect(panel).toContain("sfuVideoClaimable false");
    expect(panel).toContain("≠ invent SFU video Pass");
    expect(panel).toContain('data-sfu-video-claimable="false"');
    expect(panel).toContain('data-sfu-video-pass-claim="incomplete"');
    expect(panel).not.toMatch(/from ["']@\/app\/features/);

    const checkpoint =
      "docs/handoffs/session-checkpoint-2026-12-03-sfu-video-pass-claim.md";
    expect(existsSync(join(REPO_ROOT, checkpoint))).toBe(true);
    const ck = readText(checkpoint);
    expect(ck).toContain("Incomplete");
    expect(ck).toContain("sfuVideoClaimable");
    expect(ck).toContain("false");
    expect(ck).not.toMatch(/sfuVideoClaimable\s*\|\s*\*\*true\*\*/);

    const uiPkg = readText("apps/desktop-ui/package.json");
    const rootPkg = readText("package.json");
    expect(uiPkg).toContain("verify:sfu-video-pass-claim");
    expect(rootPkg).toContain("verify:sfu-video-pass-claim");
  });
});
