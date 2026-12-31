import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R81 remaster Groups members filter", () => {
  it("pins design · Soft L3 / multiparty invent not claimed", () => {
    const design = readText(
      "specs/backend/r81-remaster-groups-members-filter-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r81-remaster-groups-members-filter.md");
    expect(design).toContain("groups-members-filter");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-members-filter-empty");
  });

  it("wires members filter without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(door).toContain("groups-members-filter");
    expect(door).toContain("groups-members-filter-empty");
    expect(door).toContain("membersFilter");
    expect(door).not.toContain("@/app/features");
  });
});
