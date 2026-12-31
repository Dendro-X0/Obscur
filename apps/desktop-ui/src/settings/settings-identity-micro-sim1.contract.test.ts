/**
 * SIM1 — Settings Identity micro-tighten (SID1 follow-on).
 * Soft L3 invent false · Pass invent false · NIP-96 upload Pass invent false.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  SETTINGS_IDENTITY_MICRO_SIM1_NIP96_PASS_INVENT,
  SETTINGS_IDENTITY_MICRO_SIM1_PASS_INVENT,
  SETTINGS_IDENTITY_MICRO_SIM1_SOFT_L3_INVENT,
  SETTINGS_IDENTITY_MICRO_SIM1_STAMP,
} from "./settings-identity-micro-sim1";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("SIM1 Settings Identity micro-tighten", () => {
  it("stamps sim1 · local one-liner · secondary toolbar · SID1 retained · invent false", () => {
    expect(SETTINGS_IDENTITY_MICRO_SIM1_STAMP).toBe("sim1");
    expect(SETTINGS_IDENTITY_MICRO_SIM1_PASS_INVENT).toBe(false);
    expect(SETTINGS_IDENTITY_MICRO_SIM1_SOFT_L3_INVENT).toBe(false);
    expect(SETTINGS_IDENTITY_MICRO_SIM1_NIP96_PASS_INVENT).toBe(false);

    const card = readText("apps/desktop-ui/src/settings/SettingsIdentityCard.tsx");
    expect(card).toContain("SETTINGS_IDENTITY_MICRO_SIM1_STAMP");
    expect(card).toContain("settings-identity-sip1-root--${SETTINGS_IDENTITY_MICRO_SIM1_STAMP}");
    expect(card).toContain("SETTINGS_IDENTITY_DENSIFY_SID1_STAMP");
    expect(card).toContain("settings-identity-card-hero--centered");
    expect(card).toContain('data-testid="settings-avatar-local-lede"');
    expect(card).toContain("Stored on this device only.");
    expect(card).toContain("settings-identity-storage--${SETTINGS_IDENTITY_MICRO_SIM1_STAMP}");
    expect(card).toContain("Local backup");
    expect(card).toContain("NIP-96 upload Pass not claimed");
    expect(card).toContain('data-lab-soak-panel="true"');
    expect(card).not.toMatch(/from ["']@\/app\/features/);
    expect(card).not.toMatch(/\bMainShell\b/);

    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(door).toContain("SETTINGS_IDENTITY_MICRO_SIM1_STAMP");
    expect(door).toContain("settings-section--${SETTINGS_IDENTITY_MICRO_SIM1_STAMP}");
  });

  it("pins SIM1 CSS · pref-row fields · toolbar · no #fff bleach", () => {
    expect(existsSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"))).toBe(true);
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("SIM1");
    expect(css).toContain(".settings-identity-sip1-root--sim1");
    expect(css).toContain(".settings-identity-storage--sim1");
    expect(css).toContain("settings-avatar-local-lede");
    expect(css).not.toMatch(/\.settings-identity-sip1-root--sim1[^{]*\{[^}]*background:\s*#fff/s);
  });
});
