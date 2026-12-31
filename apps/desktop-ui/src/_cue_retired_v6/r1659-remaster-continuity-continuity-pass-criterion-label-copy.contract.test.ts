import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R1659 remaster Continuity continuity pass criterion label copy", () => {
  it("pins design · Soft L3 invent not claimed · Continuity invent not claimed", () => {
    const design = readText("specs/backend/r1659-remaster-continuity-continuity-pass-criterion-label-copy-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r1659-remaster-continuity-continuity-pass-criterion-label-copy.md");
    expect(design).toContain("continuity-pass-criterion-label-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("continuity-pass-criterion-label-copy");
  });

  it("wires continuity-pass-criterion-label-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/continuity/ContinuityPassReadinessPanel.tsx");
    expect(door).toContain("continuity-pass-criterion-label-copy");
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("@/app/features");
  });
});
