import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R111 remaster call records list filter", () => {
  it("pins design · Soft L3 / conference / FTS invent not claimed", () => {
    const design = readText(
      "specs/backend/r111-remaster-call-records-list-filter-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r111-remaster-call-records-list-filter.md");
    expect(design).toContain("filterCallRecordRows");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("settings-call-records-filter");
  });

  it("wires filter without MainShell dump", () => {
    const helper = readText("apps/desktop-ui/src/voice/filter-call-records.ts");
    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(helper).toContain("filterCallRecordRows");
    expect(door).toContain("presentCallRecordRows");
    expect(door).toContain("settings-call-records-filter");
    expect(door).not.toContain("@/app/features");
  });
});
