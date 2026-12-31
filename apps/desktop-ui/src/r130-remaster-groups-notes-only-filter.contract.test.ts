import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R130 remaster Groups notes-only list filter", () => {
  it("pins design · Soft L3 / Continuity / multiparty / cloud notes invent not claimed", () => {
    const design = readText(
      "specs/backend/r130-remaster-groups-notes-only-filter-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r130-remaster-groups-notes-only-filter.md");
    expect(design).toContain("groups-notes-only");
    expect(design).toContain("noteScopeIds");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-notes-only");
  });

  it("wires notes-only without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(door).toContain("groups-notes-only");
    expect(door).toContain("showNotesOnly");
    expect(door).toContain("noteScopeIds");
    expect(door).not.toContain("@/app/features");
  });
});
