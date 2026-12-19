import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  HUMAN_FIRST_HFR27,
  HUMAN_FIRST_HFR27_COMPOSITION_MAX_WIDTH,
  HUMAN_FIRST_HFR27_MAIN_SHELL_DUMP,
  HUMAN_FIRST_HFR27_NAMED_ASK,
  HUMAN_FIRST_HFR27_OWNER,
  HUMAN_FIRST_HFR27_PASS_INVENT,
  HUMAN_FIRST_HFR27_PROOF_GATE,
  HUMAN_FIRST_HFR27_STAMP,
  HUMAN_FIRST_HFR27_SURFACES,
} from "./human-first-remaster-hfr27";
import { HUMAN_FIRST_HFR_VERIFY_LADDER } from "./shell/human-first-demo-kit";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("human-first-remaster HFR27 · Settings centered composition · ≠ MainShell dump", () => {
  it("pins design · frontend · Pass invent false", () => {
    const design = "specs/backend/human-first-remaster-hfr27-design-2026-12.md";
    const spec = "docs/frontend-spec-human-first-remaster-hfr27.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("center");
    expect(readText(design)).toContain("MainShell");
    expect(readText(spec)).toContain("verify:human-first-remaster-hfr27");
    expect(readText(spec)).toContain("72rem");
    expect(HUMAN_FIRST_HFR27).toBe(true);
    expect(HUMAN_FIRST_HFR27_PASS_INVENT).toBe(false);
    expect(HUMAN_FIRST_HFR27_MAIN_SHELL_DUMP).toBe(false);
    expect(HUMAN_FIRST_HFR27_NAMED_ASK).toBe("human-first-remaster HFR27");
    expect(HUMAN_FIRST_HFR27_PROOF_GATE).toBe("verify:human-first-remaster-hfr27");
    expect(HUMAN_FIRST_HFR27_OWNER).toContain("SettingsDoor");
    expect(HUMAN_FIRST_HFR27_STAMP).toBe("hfr27");
    expect(HUMAN_FIRST_HFR27_COMPOSITION_MAX_WIDTH).toBe("72rem");
    expect([...HUMAN_FIRST_HFR27_SURFACES]).toEqual([
      "settings-door-layout--hfr27",
      "settings-stage-panel",
      "settings-composition-center",
    ]);
    expect(HUMAN_FIRST_HFR_VERIFY_LADDER).toContain("verify:human-first-remaster-hfr27");
  });

  it("wires centered composition · stage panel · section fill · no PWA dump", () => {
    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(door).toContain("HUMAN_FIRST_HFR27_STAMP");
    expect(door).toContain("settings-door-layout--hfr27");
    expect(door).toContain("settings-composition-center");
    expect(door).not.toContain("@/app/features");

    const layout = readText("apps/desktop-ui/src/donor/SettingsDoorLayout.tsx");
    expect(layout).toContain("settings-stage-panel");

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("HFR27");
    expect(css).toContain("settings-door-layout--hfr27");
    expect(css).toContain("width: min(100%, 72rem)");
    expect(css).toContain("margin-inline: auto");
    expect(css).toContain("72rem");
    expect(css).toContain("settings-stage-panel");
    expect(css).toContain("settings-composition-center");
    /* Guard: composition-center shell keeps auto when not product-doors flush. */
    expect(css).not.toMatch(
      /\.settings-door-layout--svd3\.settings-composition-center\s*\{[^}]*margin-inline:\s*0/s,
    );
    /* Composition stays centered · panel column fills the shell. */
    expect(css).toContain("fills the panel inside the centered nav|panel shell");
    expect(css).toContain("margin-inline: auto !important");
    /* Seamless: no nav|panel divider · stage card owns chrome · flush nests stay bare. */
    expect(css).toContain("border-inline-end: none");
    expect(css).toContain("settings-section-card--flush");
    expect(css).toContain('.settings-section-card:not(.settings-section-card--flush):not([data-surface="flush"])');

    const master = readText("design-system/MASTER.md");
    expect(master).toContain("HFR27");
  });
});
