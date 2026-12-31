import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R1407 remaster Groups groups rename input label copy copy", () => {
  it("pins design · Soft L3 invent not claimed · Continuity invent not claimed", () => {
    const design = readText("specs/backend/r1407-remaster-groups-groups-rename-input-label-copy-copy-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r1407-remaster-groups-groups-rename-input-label-copy-copy.md");
    expect(design).toContain("groups-rename-input-label-copy-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-rename-input-label-copy-copy");
  });

  it("wires groups-rename-input-label-copy-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(door).toContain("groups-rename-input-label-copy-copy");
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("@/app/features");
  });
});
