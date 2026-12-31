import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  STRANGER_FIRST_IMPRESSION_WAVE3_AV_PASS_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE3_BOT_LAB_LEAK,
  STRANGER_FIRST_IMPRESSION_WAVE3_FILES,
  STRANGER_FIRST_IMPRESSION_WAVE3_GA10_STAMP_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE3_MAIN_SHELL_DUMP,
  STRANGER_FIRST_IMPRESSION_WAVE3_NAMED_ASK,
  STRANGER_FIRST_IMPRESSION_WAVE3_OWNER,
  STRANGER_FIRST_IMPRESSION_WAVE3_PARENTS,
  STRANGER_FIRST_IMPRESSION_WAVE3_PASS_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE3_PROOF_GATE,
  STRANGER_FIRST_IMPRESSION_WAVE3_SOFT_L3_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE3_STAMP,
  STRANGER_FIRST_IMPRESSION_WAVE3_SURFACES,
} from "./stranger-first-impression-wave3-files";
import { GA10_COLD_RUN_CLAIMABLE } from "./ga10-packaged-stranger-cold-run";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("SFI3 · stranger Files residual · lab laundry demoted", () => {
  it("pins design · law · invent false", () => {
    const design = "specs/backend/stranger-first-impression-wave3-files-design-2026-12.md";
    const spec = "docs/frontend-spec-stranger-first-impression-wave3-files.md";
    const tip = "docs/handoffs/session-checkpoint-2026-12-13-stranger-first-impression-wave3-files.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(design)).toContain("SFI3");
    expect(readText(design)).toContain("demoFace");
    expect(readText(spec)).toContain("verify:stranger-first-impression-wave3");
    expect(STRANGER_FIRST_IMPRESSION_WAVE3_FILES).toBe(true);
    expect(STRANGER_FIRST_IMPRESSION_WAVE3_PASS_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE3_BOT_LAB_LEAK).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE3_GA10_STAMP_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE3_AV_PASS_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE3_SOFT_L3_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE3_MAIN_SHELL_DUMP).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE3_NAMED_ASK).toBe(
      "stranger first impression Wave 3 Files",
    );
    expect(STRANGER_FIRST_IMPRESSION_WAVE3_PROOF_GATE).toBe(
      "verify:stranger-first-impression-wave3",
    );
    expect(STRANGER_FIRST_IMPRESSION_WAVE3_OWNER).toContain("StorageDoor");
    expect(STRANGER_FIRST_IMPRESSION_WAVE3_STAMP).toBe("sfi3");
    expect(STRANGER_FIRST_IMPRESSION_WAVE3_SURFACES).toContain("storage-door--sfi3");
    expect(GA10_COLD_RUN_CLAIMABLE).toBe(true);
    for (const parent of STRANGER_FIRST_IMPRESSION_WAVE3_PARENTS) {
      expect(parent.length).toBeGreaterThan(0);
    }
  });

  it("wires Files stranger demotion · quarantine empty stage · CSS belt", () => {
    const files = readText("apps/desktop-ui/src/storage/StorageDoor.tsx");
    expect(files).toContain("storage-door--sfi3");
    expect(files).toContain("STRANGER_FIRST_IMPRESSION_WAVE3_STAMP");
    expect(files).toContain("props.demoFace === true ? null");
    expect(files).toContain("data-testid=\"storage-honesty\"");
    expect(files).toContain("demoFace={props.demoFace}");
    expect(files).not.toMatch(/from ["']@\/app\/features/);

    const quarantine = readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx");
    expect(quarantine).toContain("pt-quarantine--empty-stage");
    expect(quarantine).toContain("variant === \"repository\"");
    expect(quarantine).toContain("sr-only");
    expect(quarantine).toContain("data-testid=\"quarantine-honesty\"");

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("storage-door--sfi3");
    expect(css).toContain("pt-quarantine--empty-stage");
    expect(css).toContain('[data-demo-face="true"] [data-lab-soak-panel="true"]');

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:stranger-first-impression-wave3");
  });
});