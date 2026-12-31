import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  STRANGER_FIRST_IMPRESSION_WAVE11_BOT_LAB_LEAK,
  STRANGER_FIRST_IMPRESSION_WAVE11_CONTINUITY_PASS_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE11_GA10_STAMP_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE11_GA_CLAIMABLE_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE11_GROUPS,
  STRANGER_FIRST_IMPRESSION_WAVE11_INVENT_CONTACTS,
  STRANGER_FIRST_IMPRESSION_WAVE11_MAIN_SHELL_DUMP,
  STRANGER_FIRST_IMPRESSION_WAVE11_MULTIPARTY_SYNC_PASS_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE11_NAMED_ASK,
  STRANGER_FIRST_IMPRESSION_WAVE11_OWNER,
  STRANGER_FIRST_IMPRESSION_WAVE11_PARENTS,
  STRANGER_FIRST_IMPRESSION_WAVE11_PASS_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE11_PROOF_GATE,
  STRANGER_FIRST_IMPRESSION_WAVE11_SFU_VIDEO_PASS_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE11_SOFT_L3_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE11_STAMP,
  STRANGER_FIRST_IMPRESSION_WAVE11_SURFACES,
  demoteGroupsInventLaundry,
} from "./stranger-first-impression-wave11-groups";
import { GA10_COLD_RUN_CLAIMABLE } from "./ga10-packaged-stranger-cold-run";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("SFI11 · stranger Groups residual · Soft L3 / multiparty invent laundry demoted", () => {
  it("pins design · invent false · demote helper", () => {
    const design = "specs/backend/stranger-first-impression-wave11-groups-design-2026-12.md";
    const spec = "docs/frontend-spec-stranger-first-impression-wave11-groups.md";
    const tip =
      "docs/handoffs/session-checkpoint-2026-12-13-stranger-first-impression-wave11-groups.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(design)).toContain("SFI11");
    expect(readText(design)).toContain("demoFace");
    expect(readText(spec)).toContain("verify:stranger-first-impression-wave11");
    expect(STRANGER_FIRST_IMPRESSION_WAVE11_GROUPS).toBe(true);
    expect(STRANGER_FIRST_IMPRESSION_WAVE11_PASS_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE11_SOFT_L3_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE11_CONTINUITY_PASS_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE11_MULTIPARTY_SYNC_PASS_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE11_SFU_VIDEO_PASS_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE11_BOT_LAB_LEAK).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE11_GA10_STAMP_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE11_GA_CLAIMABLE_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE11_MAIN_SHELL_DUMP).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE11_INVENT_CONTACTS).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE11_NAMED_ASK).toBe(
      "stranger first impression Wave 11 Groups",
    );
    expect(STRANGER_FIRST_IMPRESSION_WAVE11_PROOF_GATE).toBe(
      "verify:stranger-first-impression-wave11",
    );
    expect(STRANGER_FIRST_IMPRESSION_WAVE11_OWNER).toContain("GroupsDoor");
    expect(STRANGER_FIRST_IMPRESSION_WAVE11_STAMP).toBe("sfi11");
    expect(STRANGER_FIRST_IMPRESSION_WAVE11_SURFACES).toContain("groups-door--sfi11");
    expect(GA10_COLD_RUN_CLAIMABLE).toBe(true);
    expect(
      demoteGroupsInventLaundry(
        "Pinned locally · Soft L3 invent not claimed · ≠ multiparty sync Pass",
        true,
      ),
    ).toBe("Pinned locally");
    for (const parent of STRANGER_FIRST_IMPRESSION_WAVE11_PARENTS) {
      expect(parent.length).toBeGreaterThan(0);
    }
  });

  it("wires GroupsDoor stamp · setStatus demote · CSS · package", () => {
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(door).toContain("groups-door--sfi11");
    expect(door).toContain("STRANGER_FIRST_IMPRESSION_WAVE11_STAMP");
    expect(door).toContain("data-sfi11");
    expect(door).toContain("demoteGroupsInventLaundry");
    expect(door).toContain("setStatusRaw");

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("groups-door--sfi11");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:stranger-first-impression-wave11");
  });
});
