import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R27 remaster DM tombstones (read-only)", () => {
  it("pins design · Soft L3 Fixed / Continuity not claimed", () => {
    const design = readText(
      "specs/backend/r27-remaster-dm-tombstones-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r27-remaster-dm-tombstones.md");
    expect(design).toContain("DmTombstonesPorts");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 Fixed\s*\*\*Pass\*\*/);
    expect(spec).toContain("settings-dm-tombstones");
    expect(spec).toContain("settings-dm-tombstones-list");
  });

  it("wires prefer-native ports without PWA dump or Soft L3 invent", () => {
    const native = readText(
      "apps/desktop-ui/src/settings/native-dm-tombstones-ports.ts",
    );
    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    const app = readText("apps/desktop-ui/src/App.tsx");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(native).toContain("buildDmListTombstonesRequest");
    expect(door).toContain("dmTombstonesPorts");
    expect(door).toContain("settings-dm-tombstones");
    expect(door).toContain("Soft L3 Fixed not claimed");
    expect(door).not.toContain("@/app/features");
    expect(app).toContain("resolveDesktopUiDmTombstonesPorts");
    expect(app).toContain("dmTombstonesPorts={resolvedDmTombstones.ports}");
    expect(home).toContain("dmTombstonesPorts");
    expect(home).not.toContain("@/app/features");
  });
});
