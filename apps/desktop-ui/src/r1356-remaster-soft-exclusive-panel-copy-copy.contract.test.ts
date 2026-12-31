import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R1356 remaster Soft exclusive panel copy copy", () => {
  it("pins design · Soft L3 invent not claimed · Continuity invent not claimed", () => {
    const design = readText("specs/backend/r1356-remaster-soft-exclusive-panel-copy-copy-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r1356-remaster-soft-exclusive-panel-copy-copy.md");
    expect(design).toContain("soft-l3-exclusive-panel-copy-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Tor Verified invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/AV invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("soft-l3-exclusive-panel-copy-copy");
  });

  it("wires soft-l3-exclusive-panel-copy-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/trust/SoftL3ExclusivePanel.tsx");
    expect(door).toContain("soft-l3-exclusive-panel-copy-copy");
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("@/app/features");
  });
});
