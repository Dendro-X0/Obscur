/**
 * SAN1 — Settings Account migrate (Notifications + Security).
 * Soft L3 invent false · Pass invent false · push delivery Pass invent false · Tor Verified invent false.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  SETTINGS_ACCOUNT_MIGRATE_SAN1_PASS_INVENT,
  SETTINGS_ACCOUNT_MIGRATE_SAN1_PUSH_DELIVERY_PASS_INVENT,
  SETTINGS_ACCOUNT_MIGRATE_SAN1_SOFT_L3_INVENT,
  SETTINGS_ACCOUNT_MIGRATE_SAN1_STAMP,
  SETTINGS_ACCOUNT_MIGRATE_SAN1_TOR_VERIFIED_INVENT,
} from "./settings-account-migrate-san1";
import { SETTINGS_SECTIONS } from "./settings-section-catalog";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("SAN1 Settings Account migrate", () => {
  it("stamps san1 · catalog Notifications+Security · wires door · invent false", () => {
    expect(SETTINGS_ACCOUNT_MIGRATE_SAN1_STAMP).toBe("san1");
    expect(SETTINGS_ACCOUNT_MIGRATE_SAN1_PASS_INVENT).toBe(false);
    expect(SETTINGS_ACCOUNT_MIGRATE_SAN1_SOFT_L3_INVENT).toBe(false);
    expect(SETTINGS_ACCOUNT_MIGRATE_SAN1_PUSH_DELIVERY_PASS_INVENT).toBe(false);
    expect(SETTINGS_ACCOUNT_MIGRATE_SAN1_TOR_VERIFIED_INVENT).toBe(false);

    expect(SETTINGS_SECTIONS.map((s) => s.id)).toContain("notifications");
    expect(SETTINGS_SECTIONS.map((s) => s.id)).toContain("security");

    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(door).toContain("SETTINGS_ACCOUNT_MIGRATE_SAN1_STAMP");
    expect(door).toContain("settings-section--${SETTINGS_ACCOUNT_MIGRATE_SAN1_STAMP}");
    expect(door).toContain('data-testid="settings-section-notifications"');
    expect(door).toContain('data-testid="settings-section-security"');
    expect(door).toContain('data-testid="settings-notifications-composition"');
    expect(door).toContain("SettingsSecurityPanel");
    expect(door).toContain("NotificationPreferencesPanel");
    expect(door).toContain("embedded");
    expect(door).not.toMatch(
      /settings-section-private-home[\s\S]*NotificationPreferencesPanel/,
    );
    expect(door).not.toMatch(/from ["']@\/app\/features/);
    expect(door).not.toMatch(/\bMainShell\b/);

    const security = readText("apps/desktop-ui/src/settings/SettingsSecurityPanel.tsx");
    expect(security).toContain("SETTINGS_ACCOUNT_MIGRATE_SAN1_STAMP");
    expect(security).toContain('data-testid="settings-security-panel"');
    expect(security).toContain('testId="settings-security-fingerprint-card"');
    expect(security).toContain('testId="settings-security-lock-card"');
    expect(security).toContain('testId="settings-security-tor-card"');
    expect(security).toContain("dispatchRemasterOpenSettingsSection");
    expect(security).toContain('data-lab-soak-panel="true"');

    const notify = readText("apps/desktop-ui/src/settings/NotificationPreferencesPanel.tsx");
    expect(notify).toContain("SETTINGS_ACCOUNT_MIGRATE_SAN1_STAMP");
    expect(notify).toContain("SettingsPreferenceToggle");
    expect(notify).toContain('testId="settings-notifications-mentions"');
    expect(notify).toContain('testId="settings-notifications-system"');
    expect(notify).toContain("props.embedded");

    const glyph = readText("apps/desktop-ui/src/donor/SettingsSectionGlyph.tsx");
    expect(glyph).toContain("notifications:");
    expect(glyph).toContain("security:");
  });

  it("pins SAN1 CSS · notifications composition · security panel · no #fff bleach", () => {
    expect(existsSync(join(REPO_ROOT, "apps/desktop-ui/src/styles.css"))).toBe(true);
    const css = readText("apps/desktop-ui/src/styles.css");
    expect(css).toContain("SAN1");
    expect(css).toContain(".settings-section--san1");
    expect(css).toContain(".settings-notifications-composition--san1");
    expect(css).toContain(".settings-security-panel--san1");
    expect(css).not.toMatch(/\.settings-notifications-composition--san1\s*\{[^}]*background:\s*#fff/s);
    expect(css).not.toMatch(/\.settings-security-panel--san1[^{]*\{[^}]*background:\s*#fff/s);

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:san1");
  });
});
