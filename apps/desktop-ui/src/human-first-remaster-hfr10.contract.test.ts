import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  HUMAN_FIRST_HFR10,
  HUMAN_FIRST_HFR10_MAIN_SHELL_DUMP,
  HUMAN_FIRST_HFR10_NAMED_ASK,
  HUMAN_FIRST_HFR10_OWNER,
  HUMAN_FIRST_HFR10_PASS_INVENT,
  HUMAN_FIRST_HFR10_PROOF_GATE,
  HUMAN_FIRST_HFR10_THEME_OPTIONS,
} from "./human-first-remaster-hfr10";
import { HUMAN_FIRST_HFR_VERIFY_LADDER } from "./shell/human-first-demo-kit";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("human-first-remaster HFR10 · light theme dual · ≠ MainShell dump", () => {
  it("pins design · frontend · identity laws", () => {
    const design = "specs/backend/human-first-remaster-hfr10-design-2026-12.md";
    const spec = "docs/frontend-spec-human-first-remaster-hfr10.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("light theme dual");
    expect(readText(design)).toContain("MainShell");
    expect(readText(spec)).toContain("verify:human-first-remaster-hfr10");
    expect(readText(spec)).toContain("uiSettings.theme");
    expect(HUMAN_FIRST_HFR10).toBe(true);
    expect(HUMAN_FIRST_HFR10_PASS_INVENT).toBe(false);
    expect(HUMAN_FIRST_HFR10_MAIN_SHELL_DUMP).toBe(false);
    expect(HUMAN_FIRST_HFR10_NAMED_ASK).toBe("human-first-remaster HFR10");
    expect(HUMAN_FIRST_HFR10_PROOF_GATE).toBe("verify:human-first-remaster-hfr10");
    expect(HUMAN_FIRST_HFR10_OWNER).toContain("remaster-theme");
    expect(HUMAN_FIRST_HFR10_THEME_OPTIONS).toEqual(["light", "dark", "system"]);
    expect(HUMAN_FIRST_HFR_VERIFY_LADDER).toContain("verify:human-first-remaster-hfr10");
  });

  it("wires theme apply · Settings Appearance · light aliases", () => {
    const theme = readText("apps/desktop-ui/src/shell/remaster-theme.ts");
    expect(theme).toContain("applyRemasterThemeMode");
    expect(theme).toContain("bootRemasterTheme");
    expect(theme).toContain("dataset.obscurTheme");

    const main = readText("apps/desktop-ui/src/main.tsx");
    expect(main).toContain("bootRemasterTheme");
    expect(main).toContain("watchRemasterSystemTheme");

    const settings = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(settings).toContain("settings-theme-fieldset");
    expect(settings).toContain("settings-theme-${option}");
    expect(settings).toContain("onThemePreferenceChange");
    expect(settings).toContain("applyRemasterThemeFromResidue");
    expect(settings).not.toMatch(/from ["']@\/app\/features/);

    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("applyRemasterThemeFromResidue");

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("HFR10");
    expect(css).toContain("--bg0: #eef1f8");
    expect(css).toContain("settings-theme-fieldset");
  });

  it("checkpoint · verify wired · checklist", () => {
    const checkpoint =
      "docs/handoffs/session-checkpoint-2026-12-03-human-first-remaster-hfr10.md";
    expect(existsSync(join(REPO_ROOT, checkpoint))).toBe(true);
    const ck = readText(checkpoint);
    expect(ck).toContain("Landed");
    expect(ck).toContain("Pass invent false");
    expect(ck).toContain("MainShell dump false");

    expect(readText("package.json")).toContain("\"verify:human-first-remaster-hfr10\"");
    expect(readText("apps/desktop-ui/package.json")).toContain(
      "human-first-remaster-hfr10.contract.test.ts",
    );
    expect(
      readText("docs/assets/demo/human-first-remaster-2026-12/presenter-checklist.md"),
    ).toContain("HFR10");
  });
});
