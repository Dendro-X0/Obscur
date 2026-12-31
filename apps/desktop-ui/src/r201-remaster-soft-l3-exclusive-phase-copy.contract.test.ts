import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R201 remaster Soft L3 exclusive phase copy", () => {
  it("pins design · Soft L3 invent / hung-dial invent not claimed", () => {
    const design = readText(
      "specs/backend/r201-remaster-soft-l3-exclusive-phase-copy-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r201-remaster-soft-l3-exclusive-phase-copy.md");
    expect(design).toContain("soft-l3-exclusive-phase-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("soft-l3-exclusive-phase-copy");
  });

  it("wires Soft L3 exclusive phase copy without MainShell dump", () => {
    const panel = readText("apps/desktop-ui/src/trust/SoftL3ExclusivePanel.tsx");
    expect(panel).toContain("soft-l3-exclusive-phase");
    expect(panel).toContain("soft-l3-exclusive-phase-copy");
    expect(panel).toContain("copyMessagePlaintext(phaseSummary)");
    expect(panel).not.toContain("@/app/features");
  });
});
