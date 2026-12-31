import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  HUMAN_FIRST_HFR29,
  HUMAN_FIRST_HFR29_MAIN_SHELL_DUMP,
  HUMAN_FIRST_HFR29_NAMED_ASK,
  HUMAN_FIRST_HFR29_OWNER,
  HUMAN_FIRST_HFR29_PASS_INVENT,
  HUMAN_FIRST_HFR29_PROOF_GATE,
  HUMAN_FIRST_HFR29_STAMP,
  HUMAN_FIRST_HFR29_SURFACES,
} from "./human-first-remaster-hfr29";
import { HUMAN_FIRST_HFR_VERIFY_LADDER } from "./shell/human-first-demo-kit";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("human-first-remaster HFR29 · Settings stage redesign · ≠ MainShell dump", () => {
  it("pins design · frontend · Pass invent false", () => {
    const design = "specs/backend/human-first-remaster-hfr29-design-2026-12.md";
    const spec = "docs/frontend-spec-human-first-remaster-hfr29.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("stage");
    expect(readText(design)).toContain("MainShell");
    expect(readText(spec)).toContain("verify:human-first-remaster-hfr29");
    expect(readText(spec)).toContain("settings-stage-grid");
    expect(HUMAN_FIRST_HFR29).toBe(true);
    expect(HUMAN_FIRST_HFR29_PASS_INVENT).toBe(false);
    expect(HUMAN_FIRST_HFR29_MAIN_SHELL_DUMP).toBe(false);
    expect(HUMAN_FIRST_HFR29_NAMED_ASK).toBe("human-first-remaster HFR29");
    expect(HUMAN_FIRST_HFR29_PROOF_GATE).toBe("verify:human-first-remaster-hfr29");
    expect(HUMAN_FIRST_HFR29_OWNER).toContain("SettingsDoor");
    expect(HUMAN_FIRST_HFR29_STAMP).toBe("hfr29");
    expect([...HUMAN_FIRST_HFR29_SURFACES]).toEqual([
      "settings-door-layout--hfr29",
      "settings-stage-grid",
      "settings-section--hfr29",
    ]);
    expect(HUMAN_FIRST_HFR_VERIFY_LADDER).toContain("verify:human-first-remaster-hfr29");
  });

  it("wires stage redesign · grids · Matrix toolbar · no PWA dump", () => {
    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(door).toContain("HUMAN_FIRST_HFR29_STAMP");
    expect(door).toContain("settings-door-layout--hfr29");
    expect(door).toContain("settings-stage-grid--network");
    expect(door).toContain("settings-stage-grid--home");
    expect(door).toContain("settings-section--hfr29");
    expect(door).not.toContain("@/app/features");

    const matrix = readText("apps/desktop-ui/src/matrix/MatrixSessionDoor.tsx");
    expect(matrix).toContain("matrix-account-toolbar");
    expect(matrix).toContain("settings-section--hfr29");

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("HFR29");
    expect(css).toContain("settings-door-layout--hfr29");
    expect(css).toContain("min-height: 0");
    expect(css).toContain("settings-stage-grid--network");

    const master = readText("design-system/MASTER.md");
    expect(master).toContain("HFR29");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:human-first-remaster-hfr29");
  });
});
