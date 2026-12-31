import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R143 remaster quarantine text filter clear", () => {
  it("pins design · Soft L3 / Continuity / wire self-send invent not claimed", () => {
    const design = readText(
      "specs/backend/r143-remaster-quarantine-text-filter-clear-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r143-remaster-quarantine-text-filter-clear.md");
    expect(design).toContain("quarantine-text-filter-clear");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("quarantine-text-filter-clear");
  });

  it("wires quarantine text filter clear without MainShell dump", () => {
    const panel = readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx");
    expect(panel).toContain("quarantine-text-filter-clear");
    expect(panel).toContain("setTextFilter(\"\")");
    expect(panel).not.toContain("@/app/features");
  });
});
