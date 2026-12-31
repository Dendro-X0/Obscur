/**
 * SSD1 — Settings sections densify (Private home · Calls · Search · Data).
 * Soft L3 invent false · Pass invent false · SFU Pass invent false.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  SETTINGS_SECTIONS_DENSIFY_SSD1_PASS_INVENT,
  SETTINGS_SECTIONS_DENSIFY_SSD1_SFU_PASS_INVENT,
  SETTINGS_SECTIONS_DENSIFY_SSD1_SOFT_L3_INVENT,
  SETTINGS_SECTIONS_DENSIFY_SSD1_STAMP,
} from "./settings-sections-densify-ssd1";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("SSD1 Settings sections densify", () => {
  it("stamps ssd1 · wires Home composition · Calls lab soak · Search card · invent false", () => {
    expect(SETTINGS_SECTIONS_DENSIFY_SSD1_STAMP).toBe("ssd1");
    expect(SETTINGS_SECTIONS_DENSIFY_SSD1_PASS_INVENT).toBe(false);
    expect(SETTINGS_SECTIONS_DENSIFY_SSD1_SOFT_L3_INVENT).toBe(false);
    expect(SETTINGS_SECTIONS_DENSIFY_SSD1_SFU_PASS_INVENT).toBe(false);

    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(door).toContain("SETTINGS_SECTIONS_DENSIFY_SSD1_STAMP");
    expect(door).toContain("settings-section--${SETTINGS_SECTIONS_DENSIFY_SSD1_STAMP}");
    expect(door).toContain('data-testid="settings-home-composition"');
    expect(door).toContain('data-testid="settings-calls-lab-soak"');
    expect(door).toContain('testId="settings-search-product-header"');
    expect(door).toContain("SettingsSectionCard");
    expect(door).toContain('testId="settings-message-search"');
    expect(door).toContain('data-testid="settings-section-private-home"');
    expect(door).toContain('data-testid="settings-section-calls"');
    expect(door).toContain('data-testid="settings-section-search"');
    expect(door).toContain('data-testid="settings-section-data"');
    expect(door).not.toMatch(/from ["']@\/app\/features/);
    expect(door).not.toMatch(/\bMainShell\b/);

    const home = readText("apps/desktop-ui/src/private-trust/PrivateHomeSessionDoor.tsx");
    expect(home).toContain("data-embedded");
    expect(home).toContain("props.embedded");
  });

  it("pins SSD1 CSS · home composition · calls lab hide · no #fff bleach", () => {
    expect(existsSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"))).toBe(true);
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("SSD1");
    expect(css).toContain(".settings-home-composition--ssd1");
    expect(css).toContain(".settings-section--ssd1");
    expect(css).toContain('settings-calls-lab-soak');
    expect(css).not.toMatch(/\.settings-home-composition--ssd1\s*\{[^}]*background:\s*#fff/s);
  });
});
