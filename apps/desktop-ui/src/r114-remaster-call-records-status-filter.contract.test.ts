import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R114 remaster call records status filter", () => {
  it("pins design · Soft L3 / conference / FTS invent not claimed", () => {
    const design = readText(
      "specs/backend/r114-remaster-call-records-status-filter-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r114-remaster-call-records-status-filter.md");
    expect(design).toContain("filterCallRecordRowsByStatus");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("settings-call-records-status");
  });

  it("wires status filter without MainShell dump", () => {
    const helper = readText("apps/desktop-ui/src/voice/filter-call-records-status.ts");
    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(helper).toContain("filterCallRecordRowsByStatus");
    expect(door).toContain("nextCallRecordsStatusFilter");
    expect(door).toContain("settings-call-records-status");
    expect(door).not.toContain("@/app/features");
  });
});
