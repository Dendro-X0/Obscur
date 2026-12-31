import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R714 remaster Groups joined filter clear copy copy", () => {
  it("pins design · Soft L3 invent not claimed", () => {
    const design = readText(
      "specs/backend/r714-remaster-groups-joined-filter-clear-copy-copy-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r714-remaster-groups-joined-filter-clear-copy-copy.md");
    expect(design).toContain("groups-joined-filter-clear-copy-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-joined-filter-clear-copy-copy");
  });

  it("wires groups-joined-filter-clear-copy-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(door).toContain("groups-joined-filter-clear-copy-copy");
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("@/app/features");
  });
});
