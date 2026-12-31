import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  SETTINGS_CALLS_PANEL_WAVE3,
  SETTINGS_CALLS_PANEL_WAVE3_FACETS_RESET,
  SETTINGS_CALLS_PANEL_WAVE3_FILTER_EMPTY,
  SETTINGS_CALLS_PANEL_WAVE3_MAINSHELL_DUMP,
  SETTINGS_CALLS_PANEL_WAVE3_NAMED_ASK,
  SETTINGS_CALLS_PANEL_WAVE3_NEXT_CUT_ID,
  SETTINGS_CALLS_PANEL_WAVE3_OWNER,
  SETTINGS_CALLS_PANEL_WAVE3_PASS_INVENT,
  SETTINGS_CALLS_PANEL_WAVE3_PROOF_GATE,
  SETTINGS_CALLS_PANEL_WAVE3_REFRESH_LABEL,
  SETTINGS_CALLS_PANEL_WAVE3_SFU_VIDEO_CLAIMABLE,
  SETTINGS_CALLS_PANEL_WAVE3_STAMP,
  settingsCallsShowingCopy,
} from "./settings-calls-panel-wave3";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("settings calls panel Wave 3 · product Calls chrome · ≠ Pass invent", () => {
  it("pins design · frontend · claimable false", () => {
    const design = "specs/backend/settings-calls-panel-wave3-design-2026-12.md";
    const spec = "docs/frontend-spec-settings-calls-panel-wave3.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("L-DONOR-VISUAL");
    expect(readText(design)).toContain("L-HUMAN-COPY");
    expect(readText(spec)).toContain("verify:settings-calls-panel-wave3");
    expect(readText(spec)).toContain("settings-calls-preference-card");
    expect(SETTINGS_CALLS_PANEL_WAVE3).toBe(true);
    expect(SETTINGS_CALLS_PANEL_WAVE3_PASS_INVENT).toBe(false);
    expect(SETTINGS_CALLS_PANEL_WAVE3_MAINSHELL_DUMP).toBe(false);
    expect(SETTINGS_CALLS_PANEL_WAVE3_SFU_VIDEO_CLAIMABLE).toBe(false);
    expect(SETTINGS_CALLS_PANEL_WAVE3_NAMED_ASK).toBe("settings calls panel Wave 3");
    expect(SETTINGS_CALLS_PANEL_WAVE3_PROOF_GATE).toBe("verify:settings-calls-panel-wave3");
    expect(SETTINGS_CALLS_PANEL_WAVE3_NEXT_CUT_ID).toBe("NAMED-ASK");
    expect(SETTINGS_CALLS_PANEL_WAVE3_OWNER).toContain("SettingsDoor");
    expect(SETTINGS_CALLS_PANEL_WAVE3_STAMP).toBe("sc3");
    expect(SETTINGS_CALLS_PANEL_WAVE3_REFRESH_LABEL).toBe("Refresh");
    expect(SETTINGS_CALLS_PANEL_WAVE3_FACETS_RESET).toBe("Clear filters");
    expect(SETTINGS_CALLS_PANEL_WAVE3_FILTER_EMPTY).toContain("No calls match");
    expect(settingsCallsShowingCopy(0, 0, false)).toBe("Showing 0 calls");
    expect(settingsCallsShowingCopy(2, 5, true)).toBe("Showing 2 of 5 calls");
  });

  it("donor surfaces · SettingsDoor wire · retain HFR6 testids", () => {
    const pref = readText("apps/desktop-ui/src/donor/SettingsCallsPreferenceCard.tsx");
    expect(pref).toContain('data-obscur-visual="sc3"');
    expect(pref).toContain("settings-calls-preference-card");
    expect(pref).not.toMatch(/from ["']@\/app\/features/);

    const history = readText("apps/desktop-ui/src/donor/SettingsCallsHistorySurface.tsx");
    expect(history).toContain("settings-call-records");
    expect(history).toContain('data-obscur-visual="sc3"');

    const row = readText("apps/desktop-ui/src/donor/SettingsCallsRecordRow.tsx");
    expect(row).toContain("settings-call-records-row");

    const settings = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(settings).toContain("SettingsCallsPreferenceCard");
    expect(settings).toContain("SettingsCallsHistorySurface");
    expect(settings).toContain("SettingsCallsRecordRow");
    expect(settings).toContain("settingsCallsShowingCopy");
    expect(settings).toContain('testId="settings-calls-product-header"');
    expect(settings).toContain("settings-preferred-dial");
    expect(settings).toContain("settings-call-records-refresh");
    expect(settings).not.toContain("Refresh call records");
    expect(settings).not.toContain("Records:");
    expect(settings).not.toContain("Reset facets");
    expect(settings).not.toContain("No call records match this filter.");
    expect(settings).not.toMatch(/from ["']@\/app\/features/);
  });

  it("checkpoint · verify wired · CSS chrome", () => {
    const checkpoint =
      "docs/handoffs/session-checkpoint-2026-12-03-settings-calls-panel-wave3.md";
    expect(existsSync(join(REPO_ROOT, checkpoint))).toBe(true);
    const ck = readText(checkpoint);
    expect(ck).toContain("Landed");
    expect(ck).toContain("Pass invent false");

    expect(readText("package.json")).toContain("\"verify:settings-calls-panel-wave3\"");
    expect(readText("apps/desktop-ui/package.json")).toContain(
      "settings-calls-panel-wave3.contract.test.ts",
    );

    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("settings-calls-preference-card");
    expect(css).toContain("settings-calls-history-surface");
    expect(css).toContain("settings-call-records-row");
  });
});
