import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R99 remaster Groups hide-muted list filter", () => {
  it("pins design · Soft L3 / multiparty / push invent not claimed", () => {
    const design = readText(
      "specs/backend/r99-remaster-groups-hide-muted-filter-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r99-remaster-groups-hide-muted-filter.md");
    expect(design).toContain("groups-hide-muted");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-hide-muted");
  });

  it("wires hide-muted without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(door).toContain("groups-hide-muted");
    expect(door).toContain("hideMuted");
    expect(door).not.toContain("@/app/features");
  });
});
