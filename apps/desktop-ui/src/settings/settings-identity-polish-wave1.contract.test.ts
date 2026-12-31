/**
 * SIP1 — Settings Identity residual densify (V18).
 * Soft L3 invent not claimed · multi-profile Pass false · Pass invent false · MainShell dump false.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { SETTINGS_IDENTITY_POLISH_WAVE1_STAMP } from "./settings-identity-polish-wave1";

const HERE = dirname(fileURLToPath(import.meta.url));
/** `src/settings/` → repo root (four levels). */
const REPO_ROOT = join(HERE, "../../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("SIP1 Settings Identity residual densify (V18)", () => {
  it("stamps sip1 · wires Identity + Profiles · invent laundry demoted · EmptyState", () => {
    expect(SETTINGS_IDENTITY_POLISH_WAVE1_STAMP).toBe("sip1");

    const card = readText("apps/desktop-ui/src/settings/SettingsIdentityCard.tsx");
    expect(card).toContain("SETTINGS_IDENTITY_POLISH_WAVE1_STAMP");
    expect(card).toContain("settings-identity-card--${SETTINGS_IDENTITY_POLISH_WAVE1_STAMP}");
    expect(card).toContain("settings-identity-sip1");
    expect(card).toContain("ProfileCompletenessStrip");
    expect(card).toContain("settings-identity-completeness sr-only");
    expect(card).toMatch(/settings-identity-storage-honesty[\s\S]*sr-only|sr-only[\s\S]*settings-identity-storage-honesty/);
    expect(card).not.toMatch(/from ["']@\/app\/features/);

    const profiles = readText("apps/desktop-ui/src/profiles/ProfilesManagePanel.tsx");
    expect(profiles).toContain("SETTINGS_IDENTITY_POLISH_WAVE1_STAMP");
    expect(profiles).toContain("profiles-manage--${SETTINGS_IDENTITY_POLISH_WAVE1_STAMP}");
    expect(profiles).toContain("EmptyState");
    expect(profiles).toMatch(/profiles-manage-invent[\s\S]*sr-only|sr-only[\s\S]*profiles-manage-invent/);
    expect(profiles).not.toMatch(/from ["']@\/app\/features/);

    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(door).toContain("settings-section--sip1");
    expect(door).toContain("SettingsIdentityCard");
    expect(door).not.toContain("ProfilesManagePanel");

    const manageDoor = readText("apps/desktop-ui/src/profiles/ProfilesManageDoor.tsx");
    expect(manageDoor).toContain("ProfilesManagePanel");
    expect(manageDoor).toContain("profiles-manage-door");
  });

  it("pins SIP1 CSS · flush cards · hairline storage · no #fff bleach", () => {
    expect(existsSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"))).toBe(true);
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain(".settings-section--sip1");
    expect(css).toContain(".settings-identity-card--sip1 .settings-identity-storage--sip1");
    expect(css).toContain(".profiles-manage--sip1");
    expect(css).not.toMatch(/\.settings-section--sip1[^{]*\{[^}]*background:\s*#fff/s);
    expect(css).not.toMatch(
      /\.settings-identity-card--sip1 \.settings-identity-storage--sip1\s*\{[^}]*background:\s*#fff/s,
    );
  });
});
