import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R1214 remaster Groups rename form copy", () => {
  it("pins design · Soft L3 invent not claimed · multiparty invent not claimed", () => {
    const design = readText("specs/backend/r1214-remaster-groups-rename-form-copy-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r1214-remaster-groups-rename-form-copy.md");
    expect(design).toContain("groups-rename-form-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/multiparty invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-rename-form-copy");
  });

  it("wires groups-rename-form-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    expect(door).toContain("groups-rename-form-copy");
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("@/app/features");
  });
});
