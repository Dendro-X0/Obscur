import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  S4_EXPORT_CONSENT_SOAK_PATH,
  S4_GROUPS_ACL_SOAK_PATH,
  S4_PROFILES_SOAK_PATH,
  S4_VISUAL_STAMP,
} from "./settings/s4-permissions-budgets";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("S4 Management & permissions · Landed L1 wire matrix", () => {
  it("design marks Landed · slices · soak paths · Tor/Continuity closed", () => {
    const design = readText(
      "specs/backend/s4-management-permissions-design-2026-11.md",
    );
    expect(design).toContain("Landed");
    expect(design).toContain("S4a");
    expect(design).toContain("S4e");
    expect(design).toContain("verify:s4-permissions");
    expect(design).toContain("one owner");
    expect(design).toContain("Tor Verified");
    expect(design).toContain("Continuity Pass");
    expect(design).toMatch(/≠ .*invent|invent not claimed|multi-profile Pass/);
    expect(design).toContain(S4_PROFILES_SOAK_PATH);
    expect(design).toContain(S4_EXPORT_CONSENT_SOAK_PATH);
    expect(design).toContain(S4_GROUPS_ACL_SOAK_PATH);
  });

  it("S4a profile manage · TitleBar dedicated door · honesty", () => {
    const manage = readText("apps/desktop-ui/src/profiles/ProfilesManagePanel.tsx");
    const door = readText("apps/desktop-ui/src/profiles/ProfilesManageDoor.tsx");
    const chip = readText("apps/desktop-ui/src/shell/TitleBarProfileChip.tsx");
    const settings = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    const store = readText("apps/desktop-ui/src/profiles/profiles-store-ports.ts");
    expect(manage).toContain("createProfile");
    expect(manage).toContain("renameProfile");
    expect(manage).toContain("removeProfile");
    expect(manage).toContain("openProfileWindow");
    expect(manage).toContain("multi-profile Pass not claimed");
    expect(manage).toContain(`data-obscur-visual={S4_VISUAL_STAMP}`);
    expect(door).toContain("ProfilesManagePanel");
    expect(door).toContain("profiles-manage-door");
    expect(chip).toContain("ProfilesManageDoor");
    expect(settings).not.toContain("ProfilesManagePanel");
    expect(store).toContain("ProfilesStorePorts");
    expect(manage).not.toMatch(/from ["']@\/app\/features/);
  });

  it("S4b group roles · self/invited · self refuse", () => {
    const ports = readText("apps/desktop-ui/src/groups/ports.ts");
    const native = readText("apps/desktop-ui/src/groups/native-joined-groups-ports.ts");
    expect(ports).toContain('role: "self" | "invited"');
    expect(ports).toContain("self row refused");
    expect(native).toContain("Cannot remove self from local roster");
    expect(native).toContain("inviteMember");
    expect(native).toContain("removeMember");
  });

  it("S4c invite authority · Trust vs Groups · DM≠contact", () => {
    const trust = readText("apps/desktop-ui/src/trust/ports.ts");
    const groups = readText("apps/desktop-ui/src/groups/ports.ts");
    const door = readText("apps/desktop-ui/src/trust/TrustDoor.tsx");
    expect(trust).toContain("sendTrustRequest");
    expect(groups).toContain("inviteMember");
    expect(door).toContain("DM ≠ contact");
  });

  it("S4d attach/export consent · no shell open · cross-profile", () => {
    const quarantine = readText("apps/desktop-ui/src/quarantine/ports.ts");
    expect(quarantine).toContain("attachBytes");
    expect(quarantine).toContain("exportItem");
    expect(quarantine).toContain("userConsentConfirmed");
    expect(quarantine).toContain("consent_required");
    expect(quarantine).toContain('allowSystemOpen: false');
    expect(quarantine).toContain("cross_profile");
  });

  it("S4e stamp + package verify + soak artifacts exist", () => {
    const manage = readText("apps/desktop-ui/src/profiles/ProfilesManagePanel.tsx");
    const door = readText("apps/desktop-ui/src/profiles/ProfilesManageDoor.tsx");
    const settings = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    const rootPkg = readText("package.json");
    const uiPkg = readText("apps/desktop-ui/package.json");
    const profiles = readText(S4_PROFILES_SOAK_PATH);
    const exportConsent = readText(S4_EXPORT_CONSENT_SOAK_PATH);
    const groupsAcl = readText(S4_GROUPS_ACL_SOAK_PATH);
    expect(manage).toContain(`data-obscur-visual={S4_VISUAL_STAMP}`);
    expect(door).toContain("ProfilesManagePanel");
    expect(settings).toContain(`data-s4-visual={S4_VISUAL_STAMP}`);
    expect(S4_VISUAL_STAMP).toBe("s4");
    expect(rootPkg).toContain("\"verify:s4-permissions\"");
    expect(uiPkg).toContain("s4-management-permissions.contract.test.ts");
    expect(profiles).toMatch(/ProfilesManage|createProfile|multi-profile/i);
    expect(exportConsent).toMatch(/consent|export/i);
    expect(groupsAcl).toMatch(/inviteMember|removeMember|leaveJoined/);
  });
});
