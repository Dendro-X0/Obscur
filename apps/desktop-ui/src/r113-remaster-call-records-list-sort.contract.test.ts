import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R113 remaster call records list sort", () => {
  it("pins design · Soft L3 / conference invent not claimed", () => {
    const design = readText(
      "specs/backend/r113-remaster-call-records-list-sort-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r113-remaster-call-records-list-sort.md");
    expect(design).toContain("sortCallRecordRows");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("settings-call-records-sort");
  });

  it("wires sort without MainShell dump", () => {
    const helper = readText("apps/desktop-ui/src/voice/sort-call-records.ts");
    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(helper).toContain("sortCallRecordRows");
    expect(door).toContain("nextCallRecordsListSort");
    expect(door).toContain("settings-call-records-sort");
    expect(door).not.toContain("@/app/features");
  });
});
