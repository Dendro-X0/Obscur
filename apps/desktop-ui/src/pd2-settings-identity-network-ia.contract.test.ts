/**
 * PD2 / PHASE-PRODUCT-DEPTH — Settings Identity/Network IA structure.
 * Tor Verified not claimed · Soft L3 invent not claimed · no new copy chrome on product headers.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("PD2 Settings Identity / Network IA", () => {
  it("pins design · groups · non-claims", () => {
    const design = readText("specs/backend/pd2-settings-identity-network-ia-design-2026-11.md");
    expect(design).toContain("PD2");
    expect(design).toContain("SETTINGS_SECTION_GROUPS");
    expect(design).toContain("NetworkSectionSummary");
    expect(design).toContain("REMASTER_OPEN_SETTINGS_SECTION_EVENT");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);

    const charter = readText("specs/backend/phase-product-depth-charter-2026-11.md");
    expect(charter).toContain("PD2");
  });

  it("wires catalog groups · nav · headers · summary · deep-link · no features dump", () => {
    const catalog = readText("apps/desktop-ui/src/settings/settings-section-catalog.ts");
    expect(catalog).toContain("SETTINGS_SECTION_GROUPS");
    expect(catalog).toContain("groupSettingsSections");
    expect(catalog).toContain('group: "account"');
    expect(catalog).toContain('group: "transport"');
    expect(catalog).toContain('group: "device"');

    const nav = readText("apps/desktop-ui/src/settings/SettingsSectionNav.tsx");
    expect(nav).toContain("groupSettingsSections");
    expect(nav).toContain("SettingsSectionNavSurface");
    const navSurface = readText("apps/desktop-ui/src/donor/SettingsSectionNavSurface.tsx");
    expect(navSurface).toContain("settings-section-group");

    const header = readText("apps/desktop-ui/src/settings/SettingsSectionProductHeader.tsx");
    expect(header).toContain("settings-section-product-header");
    expect(header).not.toContain("copyMessagePlaintext");

    const summary = readText("apps/desktop-ui/src/settings/NetworkSectionSummary.tsx");
    expect(summary).toContain("network-section-summary");
    expect(summary).toContain("≠ live mesh");
    expect(summary).not.toContain("copyMessagePlaintext");

    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(door).toContain("SettingsSectionProductHeader");
    expect(door).toContain("NetworkSectionSummary");
    expect(door).toContain("REMASTER_OPEN_SETTINGS_SECTION_EVENT");
    expect(door).not.toContain("@/app/features");

    const open = readText("apps/desktop-ui/src/settings/open-settings-section-event.ts");
    expect(open).toContain("dispatchRemasterOpenSettingsSection");

    const profilesOpen = readText("apps/desktop-ui/src/profiles/open-profiles-manage-event.ts");
    expect(profilesOpen).toContain("dispatchRemasterOpenProfilesManage");
    expect(profilesOpen).toContain("REMASTER_OPEN_PROFILES_MANAGE_EVENT");
    expect(profilesOpen).not.toContain("dispatchRemasterOpenSettingsSection");

    const manageDoor = readText("apps/desktop-ui/src/profiles/ProfilesManageDoor.tsx");
    expect(manageDoor).toContain("profiles-manage-door");

    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("REMASTER_OPEN_SETTINGS_SECTION_EVENT");
  });
});
