import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  SETTINGS_NARROW_MAX_WIDTH_PX,
  SETTINGS_VISUAL_DONOR_WAVE1,
  SETTINGS_VISUAL_DONOR_WAVE1_CALLS_EMPTY,
  SETTINGS_VISUAL_DONOR_WAVE1_CALLS_PORTS_MISSING,
  SETTINGS_VISUAL_DONOR_WAVE1_MAINSHELL_DUMP,
  SETTINGS_VISUAL_DONOR_WAVE1_NAMED_ASK,
  SETTINGS_VISUAL_DONOR_WAVE1_NEXT_CUT_ID,
  SETTINGS_VISUAL_DONOR_WAVE1_OLM_CLAIMABLE,
  SETTINGS_VISUAL_DONOR_WAVE1_OWNER,
  SETTINGS_VISUAL_DONOR_WAVE1_PASS_INVENT,
  SETTINGS_VISUAL_DONOR_WAVE1_PROOF_GATE,
  SETTINGS_VISUAL_DONOR_WAVE1_SFU_VIDEO_CLAIMABLE,
  SETTINGS_VISUAL_DONOR_WAVE1_STAMP,
} from "./settings-visual-donor-wave1";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("settings visual-donor Wave 1 · Settings shell reclaim · ≠ Pass invent", () => {
  it("pins design · frontend · claimable false", () => {
    const design = "specs/backend/settings-visual-donor-wave1-design-2026-12.md";
    const spec = "docs/frontend-spec-settings-visual-donor-wave1.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("L-DONOR-VISUAL");
    expect(readText(design)).toContain("L-NO-MAINSHELL");
    expect(readText(spec)).toContain("verify:settings-visual-donor-wave1");
    expect(readText(spec)).toContain("settings-mobile-back");
    expect(SETTINGS_VISUAL_DONOR_WAVE1).toBe(true);
    expect(SETTINGS_VISUAL_DONOR_WAVE1_PASS_INVENT).toBe(false);
    expect(SETTINGS_VISUAL_DONOR_WAVE1_MAINSHELL_DUMP).toBe(false);
    expect(SETTINGS_VISUAL_DONOR_WAVE1_SFU_VIDEO_CLAIMABLE).toBe(false);
    expect(SETTINGS_VISUAL_DONOR_WAVE1_OLM_CLAIMABLE).toBe(false);
    expect(SETTINGS_VISUAL_DONOR_WAVE1_NAMED_ASK).toBe("settings visual-donor Wave 1");
    expect(SETTINGS_VISUAL_DONOR_WAVE1_PROOF_GATE).toBe("verify:settings-visual-donor-wave1");
    expect(SETTINGS_VISUAL_DONOR_WAVE1_NEXT_CUT_ID).toContain("Wave 2");
    expect(SETTINGS_VISUAL_DONOR_WAVE1_OWNER).toContain("SettingsDoor");
    expect(SETTINGS_VISUAL_DONOR_WAVE1_STAMP).toBe("svd1");
    expect(SETTINGS_NARROW_MAX_WIDTH_PX).toBe(767);
  });

  it("donor surfaces · SettingsDoor wire · no features dump", () => {
    const layout = readText("apps/desktop-ui/src/donor/SettingsDoorLayout.tsx");
    expect(layout).toContain('data-settings-visual="svd1"');
    expect(layout).toContain("data-settings-pane");
    expect(layout).toContain("data-u2-donor");
    expect(layout).not.toMatch(/from ["']@\/app\/features/);

    const navSurface = readText("apps/desktop-ui/src/donor/SettingsSectionNavSurface.tsx");
    expect(navSurface).toContain('data-obscur-visual="svd1"');
    expect(navSurface).toContain("settings-section-nav-item");
    expect(navSurface).toContain("SettingsSectionGlyph");
    expect(navSurface).not.toMatch(/from ["']@\/app\/features/);

    const panel = readText("apps/desktop-ui/src/donor/SettingsSectionPanelSurface.tsx");
    expect(panel).toContain('data-obscur-visual="svd1"');
    expect(panel).toContain("settings-section-product-header");
    expect(panel).not.toMatch(/from ["']@\/app\/features/);

    const nav = readText("apps/desktop-ui/src/settings/SettingsSectionNav.tsx");
    expect(nav).toContain("SettingsSectionNavSurface");
    expect(nav).toContain('data-obscur-visual="v4"');

    const settings = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(settings).toContain("SettingsDoorLayout");
    expect(settings).toContain("narrowPane={settingsNarrowPane}");
    expect(settings).toContain("settings-mobile-back");
    expect(settings).toContain("SettingsSectionPanelSurface");
    expect(settings).toContain("SETTINGS_VISUAL_DONOR_WAVE1_CALLS_EMPTY");
    expect(settings).toContain("SETTINGS_VISUAL_DONOR_WAVE1_CALLS_PORTS_MISSING");
    expect(settings).toContain('testId="settings-calls-product-header"');
    expect(settings).not.toContain("No call records in kernel store yet.");
    expect(settings).not.toContain("Call records ports not wired.");
    expect(settings).not.toMatch(/from ["']@\/app\/features/);
    expect(SETTINGS_VISUAL_DONOR_WAVE1_CALLS_EMPTY).toBe("No calls yet on this device.");
    expect(SETTINGS_VISUAL_DONOR_WAVE1_CALLS_PORTS_MISSING).toContain("Call history");
  });

  it("CSS motion · four-width · verify wired · checkpoint", () => {
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("settings-section-nav-item-active");
    expect(css).toContain("settings-pane-enter");
    expect(css).toContain("@media (max-width: 767px)");
    expect(css).toContain("@media (min-width: 768px)");
    expect(css).toContain("prefers-reduced-motion");

    const checkpoint =
      "docs/handoffs/session-checkpoint-2026-12-03-settings-visual-donor-wave1.md";
    expect(existsSync(join(REPO_ROOT, checkpoint))).toBe(true);
    const ck = readText(checkpoint);
    expect(ck).toContain("Landed");
    expect(ck).toContain("Pass invent false");
    expect(ck).toContain("Wave 2");

    expect(readText("package.json")).toContain("\"verify:settings-visual-donor-wave1\"");
    expect(readText("apps/desktop-ui/package.json")).toContain(
      "settings-visual-donor-wave1.contract.test.ts",
    );
  });
});
