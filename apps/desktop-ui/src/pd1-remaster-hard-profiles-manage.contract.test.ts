/**
 * PD1 / PHASE-PRODUCT-DEPTH — hard-profiles manage L-BATCH wire.
 * multi-profile Pass not claimed · Tor Verified not claimed · no MainShell dump.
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

describe("PD1 remaster hard-profiles manage", () => {
  it("pins phase charter · PD1 design · L-BATCH · non-claims", () => {
    const charter = readText("specs/backend/phase-product-depth-charter-2026-11.md");
    expect(charter).toContain("PHASE-PRODUCT-DEPTH");
    expect(charter).toContain("PD1");
    expect(charter).toContain("L-NO-COPY-THEATER");
    expect(charter).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);

    const design = readText("specs/backend/pd1-remaster-hard-profiles-manage-design-2026-11.md");
    expect(design).toContain("PD1");
    expect(design).toContain("ProfilesManagePanel");
    expect(design).toContain("ProfilesStorePorts");
    expect(design).not.toMatch(/multi-profile Pass\s*\*\*Pass\*\*/);
    expect(design).toContain("PWA profile-switcher");
    expect(design).not.toMatch(/from ["'].*title-bar-profile-switcher/);

    const accel = readText("specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md");
    expect(accel).toContain("PHASE-PRODUCT-DEPTH");
    expect(accel).toContain("L-PHASE");
  });

  it("wires manage panel · dedicated door · TitleBar Profile menu · no Settings nest · no features dump", () => {
    const panel = readText("apps/desktop-ui/src/profiles/ProfilesManagePanel.tsx");
    expect(panel).toContain("profiles-manage");
    expect(panel).toContain("createProfile");
    expect(panel).toContain("openProfileWindow");
    expect(panel).not.toContain("copyMessagePlaintext");
    expect(panel).not.toContain("@/app/features");
    expect(panel).not.toMatch(/from ["'].*title-bar-profile-switcher/);

    const door = readText("apps/desktop-ui/src/profiles/ProfilesManageDoor.tsx");
    expect(door).toContain("profiles-manage-door");
    expect(door).toContain("ProfilesManagePanel");
    expect(door).toContain("Advanced Profile Management");
    expect(door).not.toContain("@/app/features");

    const lab = readText("apps/desktop-ui/src/profiles/lab-profiles-store-ports.ts");
    expect(lab).toContain("lab_open_window_unavailable");
    expect(lab).toContain("createLabProfilesStorePorts");

    const resolve = readText("apps/desktop-ui/src/profiles/resolve-profiles-store-ports.ts");
    expect(resolve).toContain("resolveDesktopUiProfilesStorePorts");

    const chip = readText("apps/desktop-ui/src/shell/TitleBarProfileChip.tsx");
    expect(chip).toContain("titlebar-profiles-menu");
    expect(chip).toContain("ProfilesManageDoor");
    expect(chip).toContain("titlebar-profiles-advanced");
    expect(chip).toContain("REMASTER_OPEN_PROFILES_MANAGE_EVENT");
    expect(chip).toContain("profilesStorePorts");
    expect(chip).not.toMatch(/from ["'].*title-bar-profile-switcher/);
    expect(chip).not.toContain("@/app/features");

    const chrome = readText("apps/desktop-ui/src/shell/title-bar-chrome.ts");
    expect(chrome).toContain("profilesStorePorts");
    expect(chrome).toContain("onOpenProfilesManage");

    const settings = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(settings).not.toContain("ProfilesManagePanel");
    expect(settings).not.toContain("resolveDesktopUiProfilesStorePorts");
    expect(settings).not.toContain("@/app/features");

    const open = readText("apps/desktop-ui/src/profiles/open-profiles-manage-event.ts");
    expect(open).toContain("dispatchRemasterOpenProfilesManage");
    expect(open).not.toContain("dispatchRemasterOpenSettingsSection");

    const auth = readText("apps/desktop-ui/src/auth/AuthDoor.tsx");
    expect(auth).toContain("profilesStorePorts");
    expect(auth).toContain("dispatchRemasterOpenProfilesManage");
  });
});
