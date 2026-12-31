import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R95 remaster quarantine list sort", () => {
  it("pins design · Soft L3 / Continuity / AV invent not claimed", () => {
    const design = readText(
      "specs/backend/r95-remaster-quarantine-list-sort-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r95-remaster-quarantine-list-sort.md");
    expect(design).toContain("quarantine-list-sort");
    expect(design).toContain("sortQuarantineItems");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("quarantine-list-sort");
  });

  it("wires quarantine sort without MainShell dump", () => {
    const panel = readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx");
    expect(panel).toContain("quarantine-list-sort");
    expect(panel).toContain("sortQuarantineItems");
    expect(panel).not.toContain("@/app/features");
  });
});
