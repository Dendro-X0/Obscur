import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R90 remaster Groups muted-only list filter", () => {
  it("pins design · Soft L3 / multiparty / push invent not claimed", () => {
    const design = readText(
      "specs/backend/r90-remaster-groups-muted-only-filter-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r90-remaster-groups-muted-only-filter.md");
    expect(design).toContain("groups-muted-only");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-muted-only");
  });

  it("wires muted-only without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(door).toContain("groups-muted-only");
    expect(door).toContain("showMutedOnly");
    expect(door).not.toContain("@/app/features");
  });
});
