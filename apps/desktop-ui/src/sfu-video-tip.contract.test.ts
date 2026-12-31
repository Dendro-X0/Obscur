import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { runConferenceSfuVideoWireSoak } from "./voice/conference-sfu-video-wire";
import {
  SFU_VIDEO_CAMERA_L3_CLAIMABLE,
  SFU_VIDEO_CLAIMABLE,
  SFU_VIDEO_E2EE_CONFERENCE_CLAIMABLE,
  SFU_VIDEO_MULTIPARTY_SYNC_CLAIMABLE,
  SFU_VIDEO_PASS_CLAIMABLE,
  SFU_VIDEO_PRODUCT_PATH_TIP,
  SFU_VIDEO_PRODUCT_PATH_WIRED,
  SFU_VIDEO_TIP_NAMED_ASK,
  SFU_VIDEO_TIP_NEXT_CUT_ID,
  SFU_VIDEO_TIP_OWNER,
  SFU_VIDEO_TIP_PROOF_GATE,
} from "./sfu-video-product-path-tip";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("SFU video tip", () => {
  it("pins design · sfuVideoClaimable false · ≠ invent Pass", () => {
    const design = readText("specs/backend/sfu-video-tip-design-2026-12.md");
    const spec = readText("docs/frontend-spec-sfu-video-tip.md");
    expect(design).toContain("SFU video tip");
    expect(design).toContain("sfuVideoClaimable=false");
    expect(design).not.toMatch(/sfuVideoClaimable\s*=\s*true/);
    expect(design).toContain("≠ invent SFU video Pass");
    expect(design).toContain("E2EE conference");
    expect(spec).toContain("verify:sfu-video-tip");
    expect(SFU_VIDEO_PRODUCT_PATH_TIP).toBe(true);
    expect(SFU_VIDEO_PRODUCT_PATH_WIRED).toBe(true);
    expect(SFU_VIDEO_CLAIMABLE).toBe(false);
    expect(SFU_VIDEO_PASS_CLAIMABLE).toBe(false);
    expect(SFU_VIDEO_E2EE_CONFERENCE_CLAIMABLE).toBe(false);
    expect(SFU_VIDEO_CAMERA_L3_CLAIMABLE).toBe(false);
    expect(SFU_VIDEO_MULTIPARTY_SYNC_CLAIMABLE).toBe(false);
    expect(SFU_VIDEO_TIP_NAMED_ASK).toBe("SFU video tip");
    expect(SFU_VIDEO_TIP_PROOF_GATE).toBe("verify:sfu-video-tip");
    expect(SFU_VIDEO_TIP_NEXT_CUT_ID).toBe("NAMED-ASK");
    expect(SFU_VIDEO_TIP_OWNER).toContain("SfuHonestyPanel");
  });

  it("wires Settings honesty · lab prove · soak claimable false · no MainShell", () => {
    const panel = readText("apps/desktop-ui/src/voice/SfuHonestyPanel.tsx");
    expect(panel).toContain('data-testid="sfu-video-product-path"');
    expect(panel).toContain("tip retained");
    expect(panel).toContain("sfuVideoClaimable false");
    expect(panel).toContain("≠ invent SFU video Pass");
    expect(panel).toContain('data-testid="sfu-video-lab-prove"');
    expect(panel).toContain("runConferenceSfuVideoWireSoak");
    expect(panel).toContain('data-sfu-video-claimable="false"');

    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(door).toContain("SfuHonestyPanel");
    expect(door).toContain('activeSection === "calls"');

    const soak = runConferenceSfuVideoWireSoak();
    expect(soak.ok).toBe(true);
    expect(soak.sfuVideoClaimable).toBe(false);
    expect(soak.videoSessionReady).toBe(true);

    const checkpoint = "docs/handoffs/session-checkpoint-2026-12-02-sfu-video-tip.md";
    expect(existsSync(join(REPO_ROOT, checkpoint))).toBe(true);
    const ck = readText(checkpoint);
    expect(ck).toContain("Landed");
    expect(ck).toContain("sfuVideoClaimable");
    expect(ck).not.toMatch(/from ["']@\/app\/features/);

    const rootPkg = readText("package.json");
    const uiPkg = readText("apps/desktop-ui/package.json");
    expect(uiPkg).toContain("verify:sfu-video-tip");
    expect(rootPkg).toContain("verify:sfu-video-tip");
  });
});
