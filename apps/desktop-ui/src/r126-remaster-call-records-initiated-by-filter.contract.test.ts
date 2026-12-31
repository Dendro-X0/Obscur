import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R126 remaster call records initiatedBy filter", () => {
  it("pins design · Soft L3 / conference / FTS invent not claimed", () => {
    const design = readText(
      "specs/backend/r126-remaster-call-records-initiated-by-filter-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r126-remaster-call-records-initiated-by-filter.md");
    expect(design).toContain("filterCallRecordRowsByInitiatedBy");
    expect(design).toContain("not claimed");
    expect(spec).toContain("settings-call-records-initiated");
  });

  it("wires initiated filter without MainShell dump", () => {
    const helper = readText("apps/desktop-ui/src/voice/filter-call-records-initiated-by.ts");
    const pipeline = readText("apps/desktop-ui/src/voice/filter-call-records.ts");
    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(helper).toContain("filterCallRecordRowsByInitiatedBy");
    expect(pipeline).toContain("filterCallRecordRowsByInitiatedBy");
    expect(door).toContain("settings-call-records-initiated");
    expect(door).not.toContain("@/app/features");
  });
});
