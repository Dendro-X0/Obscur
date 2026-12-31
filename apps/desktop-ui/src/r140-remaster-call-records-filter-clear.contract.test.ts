import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R140 remaster call records filter clear", () => {
  it("pins design · Soft L3 / Continuity / conference / hung-dial invent not claimed", () => {
    const design = readText(
      "specs/backend/r140-remaster-call-records-filter-clear-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r140-remaster-call-records-filter-clear.md");
    expect(design).toContain("settings-call-records-filter-clear");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("settings-call-records-filter-clear");
  });

  it("wires call records filter clear without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(door).toContain("settings-call-records-filter-clear");
    expect(door).toContain("setCallRecordsFilter(\"\")");
    expect(door).not.toContain("@/app/features");
  });
});
