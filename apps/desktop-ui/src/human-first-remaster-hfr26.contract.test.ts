import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  HUMAN_FIRST_HFR26,
  HUMAN_FIRST_HFR26_CONTINUITY_PASS_INVENT,
  HUMAN_FIRST_HFR26_MAIN_SHELL_DUMP,
  HUMAN_FIRST_HFR26_NAMED_ASK,
  HUMAN_FIRST_HFR26_OWNER,
  HUMAN_FIRST_HFR26_PANEL_MAX_WIDTH,
  HUMAN_FIRST_HFR26_PASS_INVENT,
  HUMAN_FIRST_HFR26_PROOF_GATE,
  HUMAN_FIRST_HFR26_STAMP,
  HUMAN_FIRST_HFR26_SURFACES,
} from "./human-first-remaster-hfr26";
import { HUMAN_FIRST_HFR_VERIFY_LADDER } from "./shell/human-first-demo-kit";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("human-first-remaster HFR26 · Settings comprehensive overhaul · ≠ MainShell dump", () => {
  it("pins design · frontend · v0 prompt · Pass invent false", () => {
    const design = "specs/backend/human-first-remaster-hfr26-design-2026-12.md";
    const spec = "docs/frontend-spec-human-first-remaster-hfr26.md";
    const prompt = "docs/v0-prompt-settings-hfr26.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(existsSync(join(REPO_ROOT, prompt))).toBe(true);
    expect(readText(design)).toContain("Settings");
    expect(readText(design)).toContain("MainShell");
    expect(readText(spec)).toContain("verify:human-first-remaster-hfr26");
    expect(readText(spec)).toContain("settings-rail-row");
    expect(readText(prompt).toLowerCase()).toContain("rail");
    expect(HUMAN_FIRST_HFR26).toBe(true);
    expect(HUMAN_FIRST_HFR26_PASS_INVENT).toBe(false);
    expect(HUMAN_FIRST_HFR26_MAIN_SHELL_DUMP).toBe(false);
    expect(HUMAN_FIRST_HFR26_CONTINUITY_PASS_INVENT).toBe(false);
    expect(HUMAN_FIRST_HFR26_NAMED_ASK).toBe("human-first-remaster HFR26");
    expect(HUMAN_FIRST_HFR26_PROOF_GATE).toBe("verify:human-first-remaster-hfr26");
    expect(HUMAN_FIRST_HFR26_OWNER).toContain("SettingsDoor");
    expect(HUMAN_FIRST_HFR26_STAMP).toBe("hfr26");
    expect(HUMAN_FIRST_HFR26_PANEL_MAX_WIDTH).toBe("none");
    expect([...HUMAN_FIRST_HFR26_SURFACES]).toEqual([
      "settings-door-layout--hfr26",
      "settings-section--hfr26",
      "settings-rail-row",
      "settings-danger-zone",
    ]);
    expect(HUMAN_FIRST_HFR_VERIFY_LADDER).toContain("verify:human-first-remaster-hfr26");
  });

  it("wires shell density · quiet nav · Data rail/danger · no PWA dump", () => {
    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(door).toContain("HUMAN_FIRST_HFR26_STAMP");
    expect(door).toContain("settings-door-layout--hfr26");
    expect(door).toContain("settings-section--hfr26");
    expect(door).toContain("settings-rail-row");
    expect(door).toContain("settings-danger-zone");
    expect(door).toContain("settings-section--hfr23");
    expect(door).not.toContain("@/app/features");

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("HFR26");
    expect(css).toContain("settings-section--hfr26");
    expect(css).toContain("settings-rail-row");
    expect(css).toContain("settings-danger-zone");
    expect(css).toContain("inset 3px 0 0 var(--primary)");
    expect(css).toContain("HFR27");
    expect(css).toContain("72rem");

    const master = readText("design-system/MASTER.md");
    expect(master).toContain("HFR26");
  });
});
