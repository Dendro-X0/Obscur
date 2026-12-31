import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  STRANGER_FIRST_IMPRESSION_WAVE10_AUTH,
  STRANGER_FIRST_IMPRESSION_WAVE10_AUTH_META_PRODUCT,
  STRANGER_FIRST_IMPRESSION_WAVE10_BOT_LAB_LEAK,
  STRANGER_FIRST_IMPRESSION_WAVE10_COLD_START_HONESTY,
  STRANGER_FIRST_IMPRESSION_WAVE10_CONTINUITY_PASS_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE10_GA10_STAMP_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE10_MAIN_SHELL_DUMP,
  STRANGER_FIRST_IMPRESSION_WAVE10_MULTI_PROFILE_PASS_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE10_NAMED_ASK,
  STRANGER_FIRST_IMPRESSION_WAVE10_OWNER,
  STRANGER_FIRST_IMPRESSION_WAVE10_PARENTS,
  STRANGER_FIRST_IMPRESSION_WAVE10_PASS_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE10_PROOF_GATE,
  STRANGER_FIRST_IMPRESSION_WAVE10_SOFT_L3_INVENT,
  STRANGER_FIRST_IMPRESSION_WAVE10_STAMP,
  STRANGER_FIRST_IMPRESSION_WAVE10_SURFACES,
} from "./stranger-first-impression-wave10-auth";
import { GA10_COLD_RUN_CLAIMABLE } from "./ga10-packaged-stranger-cold-run";
import { REMASTER_AUTH_META } from "./remaster-honesty-copy";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("SFI10 · stranger Auth residual · Soft L3 / Continuity invent laundry demoted", () => {
  it("pins design · invent false · product meta", () => {
    const design = "specs/backend/stranger-first-impression-wave10-auth-design-2026-12.md";
    const spec = "docs/frontend-spec-stranger-first-impression-wave10-auth.md";
    const tip =
      "docs/handoffs/session-checkpoint-2026-12-13-stranger-first-impression-wave10-auth.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(design)).toContain("SFI10");
    expect(readText(design)).toContain("demoFace");
    expect(readText(spec)).toContain("verify:stranger-first-impression-wave10");
    expect(STRANGER_FIRST_IMPRESSION_WAVE10_AUTH).toBe(true);
    expect(STRANGER_FIRST_IMPRESSION_WAVE10_PASS_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE10_SOFT_L3_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE10_CONTINUITY_PASS_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE10_BOT_LAB_LEAK).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE10_GA10_STAMP_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE10_MULTI_PROFILE_PASS_INVENT).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE10_MAIN_SHELL_DUMP).toBe(false);
    expect(STRANGER_FIRST_IMPRESSION_WAVE10_NAMED_ASK).toBe(
      "stranger first impression Wave 10 Auth",
    );
    expect(STRANGER_FIRST_IMPRESSION_WAVE10_PROOF_GATE).toBe(
      "verify:stranger-first-impression-wave10",
    );
    expect(STRANGER_FIRST_IMPRESSION_WAVE10_OWNER).toContain("AuthDoor");
    expect(STRANGER_FIRST_IMPRESSION_WAVE10_STAMP).toBe("sfi10");
    expect(STRANGER_FIRST_IMPRESSION_WAVE10_SURFACES).toContain("auth-door--sfi10");
    expect(STRANGER_FIRST_IMPRESSION_WAVE10_AUTH_META_PRODUCT).toContain(
      "Unlock opens this device",
    );
    expect(STRANGER_FIRST_IMPRESSION_WAVE10_COLD_START_HONESTY).not.toContain(
      "Pass not claimed",
    );
    expect(REMASTER_AUTH_META).toContain("Soft L3 paused");
    expect(GA10_COLD_RUN_CLAIMABLE).toBe(true);
    for (const parent of STRANGER_FIRST_IMPRESSION_WAVE10_PARENTS) {
      expect(parent.length).toBeGreaterThan(0);
    }
  });

  it("wires AuthDoor stamp · product meta · lab invent soak · CSS · package", () => {
    const door = readText("apps/desktop-ui/src/auth/AuthDoor.tsx");
    expect(door).toContain("auth-door--sfi10");
    expect(door).toContain("STRANGER_FIRST_IMPRESSION_WAVE10_STAMP");
    expect(door).toContain("data-sfi10");
    expect(door).toContain("auth-create-meta-lab");
    expect(door).toContain("auth-unlock-meta-lab");
    expect(door).toContain("REMASTER_AUTH_META");
    expect(door).toContain("STRANGER_FIRST_IMPRESSION_WAVE10_COLD_START_HONESTY");
    expect(door).not.toMatch(
      /data-testid="auth-profiles-cold-start-honesty">\s*Profiles cold-start when Show on startup and multiple profiles · multi-profile Pass not claimed/,
    );

    const en = readText("apps/desktop-ui/src/i18n/locales/en.json");
    expect(en).toContain(
      '"auth.meta": "Unlock opens this device. Continuity restore is a separate step."',
    );
    expect(en).not.toMatch(
      /"auth\.meta": "[^"]*Soft L3 paused/,
    );
    expect(en).toContain('"auth.bind.complete": "Complete setup"');
    expect(en).not.toContain("Complete bind (lab)");

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("auth-door--sfi10");
    expect(css).toContain("auth-create-meta");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:stranger-first-impression-wave10");
  });
});
