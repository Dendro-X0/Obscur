import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R138 remaster Groups joined filter clear", () => {
  it("pins design · Soft L3 / Continuity / multiparty invent not claimed", () => {
    const design = readText(
      "specs/backend/r138-remaster-groups-joined-filter-clear-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r138-remaster-groups-joined-filter-clear.md");
    expect(design).toContain("groups-joined-filter-clear");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-joined-filter-clear");
  });

  it("wires joined filter clear without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(door).toContain("groups-joined-filter-clear");
    expect(door).toContain("setJoinedFilter(\"\")");
    expect(door).not.toContain("@/app/features");
  });
});
