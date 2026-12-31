import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  SETTINGS_ADVANCED_DISCLOSURE,
  SETTINGS_STRANGER_ADVANCED_SECTION_IDS,
  SETTINGS_STRANGER_PRIMARY_SECTION_IDS,
  SETTINGS_VISUAL_DONOR_WAVE3,
  SETTINGS_VISUAL_DONOR_WAVE3_INVENT_AESTHETIC,
  SETTINGS_VISUAL_DONOR_WAVE3_MAIN_SHELL_DUMP,
  SETTINGS_VISUAL_DONOR_WAVE3_NAMED_ASK,
  SETTINGS_VISUAL_DONOR_WAVE3_OWNER,
  SETTINGS_VISUAL_DONOR_WAVE3_PASS_INVENT,
  SETTINGS_VISUAL_DONOR_WAVE3_PROOF_GATE,
  SETTINGS_VISUAL_DONOR_WAVE3_STAMP,
  SETTINGS_VISUAL_DONOR_WAVE3_SURFACES,
} from "./settings-visual-donor-wave3";
import { SETTINGS_SECTIONS } from "./settings/settings-section-catalog";
import { settingsSectionsForFace } from "./settings/filter-settings-sections";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("settings visual-donor Wave 3 · pre-V2 shell · stranger-minimal IA", () => {
  it("pins design · frontend · honesty", () => {
    const design = "specs/backend/settings-visual-donor-wave3-design-2026-12.md";
    const spec = "docs/frontend-spec-settings-visual-donor-wave3.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("L-DONOR-VISUAL");
    expect(readText(design)).toContain("stranger-minimal");
    expect(readText(spec)).toContain("verify:settings-visual-donor-wave3");
    expect(readText(spec)).toContain("SETTINGS_ADVANCED_DISCLOSURE = false");
    expect(readText(spec)).toContain("remaster-ui-north-star-2026-12.md");
    expect(SETTINGS_ADVANCED_DISCLOSURE).toBe(false);
    expect(existsSync(join(REPO_ROOT, "docs/program/remaster-ui-north-star-2026-12.md"))).toBe(true);
    expect(readText("docs/program/remaster-ui-north-star-2026-12.md")).toContain("refined");
    expect(SETTINGS_VISUAL_DONOR_WAVE3).toBe(true);
    expect(SETTINGS_VISUAL_DONOR_WAVE3_PASS_INVENT).toBe(false);
    expect(SETTINGS_VISUAL_DONOR_WAVE3_MAIN_SHELL_DUMP).toBe(false);
    expect(SETTINGS_VISUAL_DONOR_WAVE3_INVENT_AESTHETIC).toBe(false);
    expect(SETTINGS_VISUAL_DONOR_WAVE3_NAMED_ASK).toBe("settings visual-donor Wave 3");
    expect(SETTINGS_VISUAL_DONOR_WAVE3_PROOF_GATE).toBe("verify:settings-visual-donor-wave3");
    expect(SETTINGS_VISUAL_DONOR_WAVE3_OWNER).toContain("SettingsSectionNav");
    expect(SETTINGS_VISUAL_DONOR_WAVE3_STAMP).toBe("svd3");
    expect(SETTINGS_VISUAL_DONOR_WAVE3_SURFACES).toContain("settings-door--svd3");
  });

  it("full catalog always · Protocols · Home · Calls · Search visible (SPT1)", () => {
    expect([...SETTINGS_STRANGER_PRIMARY_SECTION_IDS]).toEqual([
      "identity",
      "privacy",
      "protocols",
      "data",
      "support",
    ]);
    expect([...SETTINGS_STRANGER_ADVANCED_SECTION_IDS]).toEqual([
      "private-home",
      "calls",
      "search",
    ]);
    const visible = settingsSectionsForFace(SETTINGS_SECTIONS, { demoFace: true }).map(
      (s) => s.id,
    );
    expect(visible).toEqual(SETTINGS_SECTIONS.map((s) => s.id));
    expect(visible).toContain("protocols");
    expect(visible).not.toContain("matrix");
    expect(visible).not.toContain("tor");
    expect(visible).toContain("calls");
    expect(visible).toContain("support");
    expect(visible).toContain("search");
    expect(visible).toContain("private-home");
  });

  it("wires door · nav · CSS · no features dump", () => {
    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(door).toContain("settings-door--svd3");
    expect(door).toContain("settings-door-layout--svd3");
    expect(door).toContain("SETTINGS_VISUAL_DONOR_WAVE3_STAMP");
    expect(door).not.toMatch(/from ["']@\/app\/features/);

    const nav = readText("apps/desktop-ui/src/settings/SettingsSectionNav.tsx");
    expect(nav).not.toContain("settings-advanced-toggle");
    expect(nav).not.toContain("showAdvanced");
    expect(nav).toContain('data-settings-catalog="full"');
    expect(nav).toContain('data-settings-visual={SETTINGS_VISUAL_DONOR_WAVE3_STAMP}');
    expect(nav).not.toMatch(/from ["']@\/app\/features/);

    const filter = readText("apps/desktop-ui/src/settings/filter-settings-sections.ts");
    expect(filter).toContain("settingsSectionsForFace");
    expect(filter).toContain("Advanced disclosure retired");
    expect(filter).toContain("showAdvanced");

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("settings-door-layout--svd3");
    expect(css).toContain("settings-door--svd3");
    expect(css).toContain("flush two-pane");
    expect(css).toContain("Intentional content column");
    expect(css).toContain("fills the panel inside the centered nav|panel shell");
    expect(css).toContain("Donor stage card");
    expect(css).toContain("no vertical divider");
    expect(css).toContain("width: min(100%, 72rem)");
    expect(css).toContain("margin-inline: auto");
    expect(css).toContain("margin-inline: auto !important");
    expect(css).toContain(".product-doors-panel .settings-door");
    expect(css).toContain("settings-composition-center");
    /* product-doors must keep Settings composition centered (donor max-w-6xl). */
    expect(css).toMatch(
      /\.product-doors-shell[\s\S]*?settings-composition-center[\s\S]*?margin-inline:\s*auto\s*!important/s,
    );
    expect(css).toMatch(
      /\.settings-door-layout\.settings-door-layout--svd3\.settings-composition-center\s*\{[^}]*margin-inline:\s*auto/s,
    );
    expect(css).toContain("matrix-session-form--secondary");
    expect(css).toContain("no neon glow");
    const northStar = readText("docs/program/remaster-ui-north-star-2026-12.md");
    expect(northStar).toContain("Telegram X");
    expect(northStar).toContain("Centered Settings composition");

    const matrix = readText("apps/desktop-ui/src/matrix/MatrixSessionDoor.tsx");
    expect(matrix).toContain("matrix-session-form--secondary");
    expect(matrix).toContain("Sign in with access token");
    expect(matrix).not.toContain("Sign in (password · dual-device path)");

    const layout = readText("apps/desktop-ui/src/donor/SettingsDoorLayout.tsx");
    expect(layout).toContain('data-settings-svd3="svd3"');
    expect(layout).not.toMatch(/from ["']@\/app\/features/);
  });
});
