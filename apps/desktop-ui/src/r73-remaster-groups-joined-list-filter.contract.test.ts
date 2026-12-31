import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R73 remaster Groups joined list filter", () => {
  it("pins design · Soft L3 / multiparty invent not claimed", () => {
    const design = readText(
      "specs/backend/r73-remaster-groups-joined-list-filter-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r73-remaster-groups-joined-list-filter.md");
    expect(design).toContain("groups-joined-filter");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-joined-filter");
    expect(spec).toContain("groups-joined-filter-empty");
  });

  it("wires GroupsDoor filter without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(door).toContain("groups-joined-filter");
    expect(door).toContain("groups-joined-filter-empty");
    expect(door).toContain("joinedFilter");
    expect(door).not.toContain("@/app/features");
  });
});
