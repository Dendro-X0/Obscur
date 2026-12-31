import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  STRANGER_FIRST_IMPRESSION_WAVE5_BOT_LAB_LEAK,
  STRANGER_FIRST_IMPRESSION_WAVE5_CONTINUITY,
  STRANGER_FIRST_IMPRESSION_WAVE5_CONTINUITY_PASS_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE5_GA10_STAMP_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE5_MAIN_SHELL_DUMP,
  STRANGER_FIRST_IMPRESSION_WAVE5_NAMED_ASK,
  STRANGER_FIRST_IMPRESSION_WAVE5_OWNER,
  STRANGER_FIRST_IMPRESSION_WAVE5_PARENTS,
  STRANGER_FIRST_IMPRESSION_WAVE5_PASS_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE5_PROOF_GATE,
  STRANGER_FIRST_IMPRESSION_WAVE5_SOFT_L3_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE5_STAMP,
  STRANGER_FIRST_IMPRESSION_WAVE5_SURFACES,
} from "./stranger-first-impression-wave5-continuity";
import { GA10_COLD_RUN_CLAIMABLE } from "./ga10-packaged-stranger-cold-run";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("SFI5 · stranger Continuity residual · Lab chip demoted", () => {
  it("pins design · law · invent false", () => {
    const design = "specs/backend/stranger-first-impression-wave5-continuity-design-2026-12.md";
    const spec = "docs/frontend-spec-stranger-first-impression-wave5-continuity.md";
    const tip =
      "docs/handoffs/session-checkpoint-2026-12-13-stranger-first-impression-wave5-continuity.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(design)).toContain("SFI5");
    expect(readText(design)).toContain("demoFace");
    expect(readText(spec)).toContain("verify:stranger-first-impression-wave5");
    expect(STRANGER_FIRST_IMPRESSION_WAVE5_CONTINUITY).toBe(true);
    expect(STRANGER_FIRST_IMPRESSION_WAVE5_PASS_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE5_CONTINUITY_PASS_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE5_BOT_LAB_LEAK).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE5_GA10_STAMP_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE5_SOFT_L3_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE5_MAIN_SHELL_DUMP).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE5_NAMED_ASK).toBe(
      "stranger first impression Wave 5 Continuity",
    );
    expect(STRANGER_FIRST_IMPRESSION_WAVE5_PROOF_GATE).toBe(
      "verify:stranger-first-impression-wave5",
    );
    expect(STRANGER_FIRST_IMPRESSION_WAVE5_OWNER).toContain("ContinuityDoor");
    expect(STRANGER_FIRST_IMPRESSION_WAVE5_STAMP).toBe("sfi5");
    expect(STRANGER_FIRST_IMPRESSION_WAVE5_SURFACES).toContain("continuity-door--sfi5");
    expect(GA10_COLD_RUN_CLAIMABLE).toBe(true);
    for (const parent of STRANGER_FIRST_IMPRESSION_WAVE5_PARENTS) {
      expect(parent.length).toBeGreaterThan(0);
    }
  });

  it("wires Continuity stranger demotion · Settings forward · CSS belt", () => {
    const door = readText("apps/desktop-ui/src/continuity/ContinuityDoor.tsx");
    expect(door).toContain("continuity-door--sfi5");
    expect(door).toContain("STRANGER_FIRST_IMPRESSION_WAVE5_STAMP");
    expect(door).toContain("demoFace?: boolean");
    expect(door).toContain("hideLab={strangerFace}");
    expect(door).toContain("Devices enrolled on this computer.");
    expect(door).not.toMatch(/from ["']@\/app\/features/);

    const nav = readText("apps/desktop-ui/src/continuity/ContinuityScopeNav.tsx");
    expect(nav).toContain("hideLab");
    expect(nav).toContain('scope.id !== "lab"');

    const settings = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(settings).toContain("demoFace={props.demoFace}");

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("continuity-door--sfi5");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:stranger-first-impression-wave5");
  });
});
