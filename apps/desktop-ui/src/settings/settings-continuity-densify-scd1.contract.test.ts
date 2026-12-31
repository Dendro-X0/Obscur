/**
 * SCD1 — Settings Continuity densify.
 * Soft L3 invent false · Continuity Pass invent false · account-sync claimable false.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  SETTINGS_CONTINUITY_DENSIFY_SCD1_ACCOUNT_SYNC_CLAIMABLE,
  SETTINGS_CONTINUITY_DENSIFY_SCD1_PASS_INVENT,
  SETTINGS_CONTINUITY_DENSIFY_SCD1_SOFT_L3_INVENT,
  SETTINGS_CONTINUITY_DENSIFY_SCD1_STAMP,
} from "./settings-continuity-densify-scd1";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("SCD1 Settings Continuity densify", () => {
  it("stamps scd1 · wires section + embedded door composition · invent false", () => {
    expect(SETTINGS_CONTINUITY_DENSIFY_SCD1_STAMP).toBe("scd1");
    expect(SETTINGS_CONTINUITY_DENSIFY_SCD1_PASS_INVENT).toBe(false);
    expect(SETTINGS_CONTINUITY_DENSIFY_SCD1_SOFT_L3_INVENT).toBe(false);
    expect(SETTINGS_CONTINUITY_DENSIFY_SCD1_ACCOUNT_SYNC_CLAIMABLE).toBe(false);

    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(door).toContain("SETTINGS_CONTINUITY_DENSIFY_SCD1_STAMP");
    expect(door).toContain("settings-section--${SETTINGS_CONTINUITY_DENSIFY_SCD1_STAMP}");
    expect(door).toContain('data-testid="settings-section-continuity"');
    expect(door).not.toMatch(/from ["']@\/app\/features/);
    expect(door).not.toMatch(/\bMainShell\b/);

    const continuity = readText("apps/desktop-ui/src/continuity/ContinuityDoor.tsx");
    expect(continuity).toContain("SETTINGS_CONTINUITY_DENSIFY_SCD1_STAMP");
    expect(continuity).toContain("continuity-door--${SETTINGS_CONTINUITY_DENSIFY_SCD1_STAMP}");
    expect(continuity).toContain("continuity-backup-composition--${SETTINGS_CONTINUITY_DENSIFY_SCD1_STAMP}");
    expect(continuity).toContain('data-testid={embedded ? "continuity-backup-composition"');
    expect(continuity).toContain("ContinuitySummaryStrip");
    expect(continuity).toContain("ContinuityBackupCard");
    expect(continuity).toContain("ContinuityAccountSyncCard");
  });

  it("pins SCD1 CSS · backup composition · summary strip · no #fff bleach", () => {
    expect(existsSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"))).toBe(true);
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("SCD1");
    expect(css).toContain(".continuity-door--scd1");
    expect(css).toContain(".continuity-backup-composition--scd1");
    expect(css).toContain(".settings-section--scd1");
    expect(css).not.toMatch(/\.continuity-backup-composition--scd1\s*\{[^}]*background:\s*#fff/s);
  });
});
