import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R92 remaster Groups pinned-only list filter", () => {
  it("pins design · Soft L3 / multiparty invent not claimed", () => {
    const design = readText(
      "specs/backend/r92-remaster-groups-pinned-only-filter-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r92-remaster-groups-pinned-only-filter.md");
    expect(design).toContain("groups-pinned-only");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-pinned-only");
  });

  it("wires pinned-only without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(door).toContain("groups-pinned-only");
    expect(door).toContain("showPinnedOnly");
    expect(door).not.toContain("@/app/features");
  });
});
