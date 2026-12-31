import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R100 remaster Trust CRM list sort", () => {
  it("pins design · Soft L3 / Continuity invent not claimed", () => {
    const design = readText(
      "specs/backend/r100-remaster-trust-crm-sort-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r100-remaster-trust-crm-sort.md");
    expect(design).toContain("trust-edges-sort");
    expect(design).toContain("sortTrustEdges");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("trust-edges-sort");
  });

  it("wires Trust sort without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/trust/TrustDoor.tsx");
    expect(door).toContain("trust-edges-sort");
    expect(door).toContain("sortTrustEdges");
    expect(door).not.toContain("@/app/features");
  });
});
