import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R76 remaster quarantine list filter", () => {
  it("pins design · Soft L3 / Continuity / AV invent not claimed", () => {
    const design = readText(
      "specs/backend/r76-remaster-quarantine-list-filter-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r76-remaster-quarantine-list-filter.md");
    expect(design).toContain("filterQuarantineItems");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("quarantine-text-filter");
  });

  it("wires quarantine text filter without MainShell dump", () => {
    const helper = readText("apps/desktop-ui/src/quarantine/filter-quarantine-items.ts");
    const panel = readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx");
    expect(helper).toContain("filterQuarantineItems");
    expect(helper).toContain("≠ Soft L3 invent");
    expect(panel).toContain("quarantine-text-filter");
    expect(panel).toContain("filterQuarantineItems");
    expect(panel).not.toContain("@/app/features");
  });
});
