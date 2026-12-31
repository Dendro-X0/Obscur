import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("S4 Management & permissions · design companion", () => {
  it("design is Active or Landed · slices · external gate · Tor/Continuity closed", () => {
    const design = readText(
      "specs/backend/s4-management-permissions-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-s4-management-permissions.md");
    expect(design).toMatch(/\*\*Active \(design\)\*\*|\*\*Landed \(L1\)\*\*/);
    expect(design).not.toContain("Active=false");
    expect(design).toContain("S4a");
    expect(design).toContain("S4b");
    expect(design).toContain("S4c");
    expect(design).toContain("S4d");
    expect(design).toContain("S4e");
    expect(design).toContain("ProfilesStorePorts");
    expect(design).toContain("QuarantinePorts");
    expect(design).toContain("verify:s4-design");
    expect(design).toContain("viable-with-constraints");
    expect(design).toContain("one owner");
    expect(design).toContain("RFC 9750");
    expect(design).toContain("Tor Verified");
    expect(design).toContain("Continuity Pass");
    expect(spec).toContain("ProfilesManagePanel");
    expect(spec).toContain("SettingsDoor");
    expect(spec).not.toMatch(/from ["']@\/app\/features/);
  });

  it("owners exist — ProfilesManage door · Quarantine export consent · Groups self refuse · no MainShell", () => {
    const manage = readText("apps/desktop-ui/src/profiles/ProfilesManagePanel.tsx");
    const door = readText("apps/desktop-ui/src/profiles/ProfilesManageDoor.tsx");
    const store = readText("apps/desktop-ui/src/profiles/profiles-store-ports.ts");
    const quarantine = readText("apps/desktop-ui/src/quarantine/ports.ts");
    const groups = readText("apps/desktop-ui/src/groups/ports.ts");
    const settings = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    const chip = readText("apps/desktop-ui/src/shell/TitleBarProfileChip.tsx");
    expect(manage).toContain("createProfile");
    expect(manage).toContain("multi-profile Pass not claimed");
    expect(manage).not.toMatch(/from ["']@\/app\/features/);
    expect(door).toContain("ProfilesManagePanel");
    expect(chip).toContain("ProfilesManageDoor");
    expect(store).toContain("ProfilesStorePorts");
    expect(store).toContain("createProfile");
    expect(quarantine).toContain("userConsentConfirmed");
    expect(quarantine).toContain('allowSystemOpen: false');
    expect(quarantine).toContain("consent_required");
    expect(groups).toContain('role: "self" | "invited"');
    expect(groups).toContain("self row refused");
    expect(settings).not.toContain("ProfilesManagePanel");
    expect(settings).not.toMatch(/from ["']@\/app\/features/);
  });

  it("package verify:s4-design wires contract", () => {
    const rootPkg = readText("package.json");
    const uiPkg = readText("apps/desktop-ui/package.json");
    expect(rootPkg).toContain("\"verify:s4-design\"");
    expect(uiPkg).toContain("s4-management-permissions-design.contract.test.ts");
  });
});
