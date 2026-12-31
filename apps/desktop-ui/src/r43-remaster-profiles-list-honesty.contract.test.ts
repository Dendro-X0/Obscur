import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R43 remaster profiles list honesty", () => {
  it("pins design · multi-profile Pass not claimed", () => {
    const design = readText(
      "specs/backend/r43-remaster-profiles-list-honesty-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r43-remaster-profiles-list-honesty.md");
    expect(design).toContain("Profiles honesty");
    expect(design).toContain("not claimed");
    expect(design).toContain("multi-profile Pass");
    expect(design).not.toMatch(/multi-profile Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("profiles-list-refresh");
  });

  it("wires honesty panel without PWA switcher dump", () => {
    const panel = readText("apps/desktop-ui/src/profiles/ProfilesHonestyPanel.tsx");
    const lab = readText("apps/desktop-ui/src/profiles/lab-profiles-list-ports.ts");
    const settings = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(panel).toContain("profiles-list-refresh");
    expect(panel).toContain("multi-profile Pass not claimed");
    expect(panel).not.toContain("TitleBarProfileSwitcher");
    expect(panel).not.toContain("@/app/features");
    expect(lab).toContain("obscur.remaster.profiles.list.v1");
    expect(lab).toContain("REMASTER_PROFILES_LIST_KEY");
    expect(lab).not.toContain("ProfileRegistryService");
    expect(settings).toContain("ProfilesHonestyPanel");
    expect(settings).toContain("createLabProfilesListPorts");
    expect(settings).toContain("resolveDesktopUiProfilesListPorts");
    expect(settings).toContain("createNativeProfilesListPorts");
    expect(settings).not.toContain("@/app/features");
  });
});
