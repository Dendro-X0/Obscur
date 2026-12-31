import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  HUMAN_FIRST_HFR31,
  HUMAN_FIRST_HFR31_MAIN_SHELL_DUMP,
  HUMAN_FIRST_HFR31_NAMED_ASK,
  HUMAN_FIRST_HFR31_OWNER,
  HUMAN_FIRST_HFR31_PASS_INVENT,
  HUMAN_FIRST_HFR31_PROOF_GATE,
  HUMAN_FIRST_HFR31_STAMP,
  HUMAN_FIRST_HFR31_SURFACES,
} from "./human-first-remaster-hfr31";
import { HUMAN_FIRST_HFR_VERIFY_LADDER } from "./shell/human-first-demo-kit";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("human-first-remaster HFR31 · Settings stage layout · ≠ MainShell dump", () => {
  it("pins design · frontend · invent false · ladder", () => {
    const design = "specs/backend/human-first-remaster-hfr31-design-2026-12.md";
    const spec = "docs/frontend-spec-human-first-remaster-hfr31.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("layout coordination");
    expect(readText(design)).toContain("MainShell");
    expect(readText(spec)).toContain("verify:human-first-remaster-hfr31");
    expect(HUMAN_FIRST_HFR31).toBe(true);
    expect(HUMAN_FIRST_HFR31_PASS_INVENT).toBe(false);
    expect(HUMAN_FIRST_HFR31_MAIN_SHELL_DUMP).toBe(false);
    expect(HUMAN_FIRST_HFR31_NAMED_ASK).toBe("human-first-remaster HFR31");
    expect(HUMAN_FIRST_HFR31_PROOF_GATE).toBe("verify:human-first-remaster-hfr31");
    expect(HUMAN_FIRST_HFR31_OWNER).toContain("SettingsDoor");
    expect(HUMAN_FIRST_HFR31_STAMP).toBe("hfr31");
    expect([...HUMAN_FIRST_HFR31_SURFACES]).toEqual([
      "settings-section--hfr31",
      "settings-stage-grid--home",
      "settings-stage-grid--network",
      "settings-stage-span",
    ]);
    expect(HUMAN_FIRST_HFR_VERIFY_LADDER).toContain("verify:human-first-remaster-hfr31");
  });

  it("wires Home span · Network span · Matrix widths · wipe confirm · no PWA dump", () => {
    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(door).toContain("settings-section--hfr31");
    expect(door).toContain("HUMAN_FIRST_HFR31_STAMP");
    expect(door).toContain("settings-stage-span");
    expect(door).toContain('className="settings-wipe-confirm"');
    expect(door).not.toContain("settings-wipe-confirm settings-preference-row");
    expect(door).not.toContain("@/app/features");

    const matrix = readText("apps/desktop-ui/src/matrix/MatrixSessionDoor.tsx");
    expect(matrix).toContain("settings-section--hfr31");
    expect(matrix).not.toContain("@/app/features");

    const home = readText("apps/desktop-ui/src/private-trust/PrivateHomeSessionDoor.tsx");
    expect(home).toContain("settings-action-dock--inline");

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("HFR31");
    expect(css).toContain("settings-stage-span");
    expect(css).toContain("settings-section--hfr31");
    expect(css).toContain("grid-column: 1 / -1");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:human-first-remaster-hfr31");
  });
});
