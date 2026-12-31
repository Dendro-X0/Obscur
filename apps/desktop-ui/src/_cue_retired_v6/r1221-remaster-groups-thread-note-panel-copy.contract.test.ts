import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R1221 remaster Groups thread note panel copy", () => {
  it("pins design · Soft L3 invent not claimed · multiparty invent not claimed", () => {
    const design = readText("specs/backend/r1221-remaster-groups-thread-note-panel-copy-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r1221-remaster-groups-thread-note-panel-copy.md");
    expect(design).toContain("groups-thread-note-panel-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/multiparty invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-thread-note-panel-copy");
  });

  it("wires groups-thread-note-panel-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(door).toContain("groups-thread-note-panel-copy");
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("@/app/features");
  });
});
