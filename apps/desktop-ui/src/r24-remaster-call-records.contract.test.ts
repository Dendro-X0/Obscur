import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R24 remaster call records (read-only)", () => {
  it("pins design · Soft L3 Fixed / conference not claimed", () => {
    const design = readText(
      "specs/backend/r24-remaster-call-records-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r24-remaster-call-records.md");
    expect(design).toContain("listRecords");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/conference\s*\*\*Pass\*\*/);
    expect(spec).toContain("settings-call-records");
    expect(spec).toContain("settings-section-calls");
  });

  it("wires prefer-native ports without PWA dump or conference invent", () => {
    const native = readText(
      "apps/desktop-ui/src/voice/native-call-records-ports.ts",
    );
    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    const catalog = readText(
      "apps/desktop-ui/src/settings/settings-section-catalog.ts",
    );
    const app = readText("apps/desktop-ui/src/App.tsx");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(native).toContain("createNativePersistenceStorePorts");
    expect(native).toContain("listCallRecords");
    expect(native).not.toContain("buildPersistenceListCallRecordsRequest");
    expect(door).toContain("callRecordsPorts");
    expect(door).toContain("settings-call-records");
    expect(door).toContain("conference not claimed");
    expect(door).not.toContain("@/app/features");
    expect(catalog).toContain('"calls"');
    expect(app).toContain("resolveDesktopUiCallRecordsPorts");
    expect(app).toContain("callRecordsPorts={resolvedCallRecords.ports}");
    expect(home).toContain("callRecordsPorts");
    expect(home).not.toContain("@/app/features");
  });
});
