import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  STRANGER_FIRST_IMPRESSION_WAVE12_BOT_LAB_LEAK,
  STRANGER_FIRST_IMPRESSION_WAVE12_COMMUNITY,
  STRANGER_FIRST_IMPRESSION_WAVE12_CONTINUITY_PASS_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE12_GA10_STAMP_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE12_GA_CLAIMABLE_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE12_MAIN_SHELL_DUMP,
  STRANGER_FIRST_IMPRESSION_WAVE12_MULTIPARTY_LEAVE_PASS_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE12_NAMED_ASK,
  STRANGER_FIRST_IMPRESSION_WAVE12_OWNER,
  STRANGER_FIRST_IMPRESSION_WAVE12_PARENTS,
  STRANGER_FIRST_IMPRESSION_WAVE12_PASS_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE12_PROOF_GATE,
  STRANGER_FIRST_IMPRESSION_WAVE12_REGISTRY_PASS_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE12_REGISTRY_PRODUCT,
  STRANGER_FIRST_IMPRESSION_WAVE12_SOFT_L3_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE12_STAMP,
  STRANGER_FIRST_IMPRESSION_WAVE12_SURFACES,
} from "./stranger-first-impression-wave12-community";
import { GA10_COLD_RUN_CLAIMABLE } from "./ga10-packaged-stranger-cold-run";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("SFI12 · stranger Community residual · registry / leave invent laundry demoted", () => {
  it("pins design · invent false · product copy", () => {
    const design = "specs/backend/stranger-first-impression-wave12-community-design-2026-12.md";
    const spec = "docs/frontend-spec-stranger-first-impression-wave12-community.md";
    const tip =
      "docs/handoffs/session-checkpoint-2026-12-13-stranger-first-impression-wave12-community.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(design)).toContain("SFI12");
    expect(readText(design)).toContain("demoFace");
    expect(readText(spec)).toContain("verify:stranger-first-impression-wave12");
    expect(STRANGER_FIRST_IMPRESSION_WAVE12_COMMUNITY).toBe(true);
    expect(STRANGER_FIRST_IMPRESSION_WAVE12_PASS_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE12_SOFT_L3_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE12_CONTINUITY_PASS_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE12_MULTIPARTY_LEAVE_PASS_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE12_REGISTRY_PASS_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE12_BOT_LAB_LEAK).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE12_GA10_STAMP_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE12_GA_CLAIMABLE_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE12_MAIN_SHELL_DUMP).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE12_NAMED_ASK).toBe(
      "stranger first impression Wave 12 Community",
    );
    expect(STRANGER_FIRST_IMPRESSION_WAVE12_PROOF_GATE).toBe(
      "verify:stranger-first-impression-wave12",
    );
    expect(STRANGER_FIRST_IMPRESSION_WAVE12_OWNER).toContain("CommunityHomePanel");
    expect(STRANGER_FIRST_IMPRESSION_WAVE12_STAMP).toBe("sfi12");
    expect(STRANGER_FIRST_IMPRESSION_WAVE12_SURFACES).toContain("community-home--sfi12");
    expect(STRANGER_FIRST_IMPRESSION_WAVE12_REGISTRY_PRODUCT).not.toMatch(/Pass not claimed/i);
    expect(GA10_COLD_RUN_CLAIMABLE).toBe(true);
    for (const parent of STRANGER_FIRST_IMPRESSION_WAVE12_PARENTS) {
      expect(parent.length).toBeGreaterThan(0);
    }
  });

  it("wires Community panels · GroupsDoor compose · CSS · package", () => {
    const home = readText("apps/desktop-ui/src/groups/CommunityHomePanel.tsx");
    expect(home).toContain("community-home--sfi12");
    expect(home).toContain("STRANGER_FIRST_IMPRESSION_WAVE12_STAMP");
    expect(home).toContain("STRANGER_FIRST_IMPRESSION_WAVE12_REGISTRY_PRODUCT");

    const leave = readText("apps/desktop-ui/src/groups/CommunityLeavePanel.tsx");
    expect(leave).toContain("community-leave--sfi12");
    expect(leave).toContain("STRANGER_FIRST_IMPRESSION_WAVE12_LEAVE_CONFIRM_PRODUCT");

    const invite = readText("apps/desktop-ui/src/groups/CommunityInviteConnectionsDialog.tsx");
    expect(invite).toContain("community-invite-panel--sfi12");
    expect(invite).toContain("demoteCommunityInventLaundry");

    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(door).toContain("groups-door--sfi12");
    expect(door).toContain("demoteCommunityInventLaundry");
    expect(door).toContain("demoFace={strangerFace}");

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("community-home--sfi12");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:stranger-first-impression-wave12");
  });
});
