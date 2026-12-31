import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R26 remaster profile wipe (Settings Data)", () => {
  it("pins design · Soft L3 Fixed / Continuity not claimed", () => {
    const design = readText(
      "specs/backend/r26-remaster-profile-wipe-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r26-remaster-profile-wipe.md");
    expect(design).toContain("ProfileWipePorts");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 Fixed\s*\*\*Pass\*\*/);
    expect(spec).toContain("settings-profile-wipe");
    expect(spec).toContain("settings-section-data");
  });

  it("wires prefer-native ports without PWA dump or Soft L3 invent", () => {
    const native = readText(
      "apps/desktop-ui/src/settings/native-profile-wipe-ports.ts",
    );
    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    const catalog = readText(
      "apps/desktop-ui/src/settings/settings-section-catalog.ts",
    );
    const app = readText("apps/desktop-ui/src/App.tsx");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(native).toContain("createNativePersistenceStorePorts");
    expect(native).toContain("wipeProfileLocalData");
    expect(native).not.toContain("buildPersistenceWipeProfileLocalDataRequest");
    expect(door).toContain("profileWipePorts");
    expect(door).toContain("settings-profile-wipe");
    expect(door).toContain("Soft L3 Fixed not claimed");
    expect(door).not.toContain("@/app/features");
    expect(catalog).toContain('"data"');
    expect(app).toContain("resolveAccountSpineWipePorts");
    expect(app).toContain("profileWipePorts={resolvedProfileWipe.ports}");
    expect(home).toContain("profileWipePorts");
    expect(home).not.toContain("@/app/features");
  });
});
