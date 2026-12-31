import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R103 remaster Groups joined list sort", () => {
  it("pins design · Soft L3 / multiparty invent not claimed", () => {
    const design = readText(
      "specs/backend/r103-remaster-groups-list-sort-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r103-remaster-groups-list-sort.md");
    expect(design).toContain("groups-list-sort");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-list-sort");
  });

  it("wires Groups list sort without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(door).toContain("groups-list-sort");
    expect(door).toContain("compareJoinedListRows");
    expect(door).not.toContain("@/app/features");
  });
});
