import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R74 remaster Trust CRM filter", () => {
  it("pins design · Soft L3 / Continuity invent not claimed", () => {
    const design = readText(
      "specs/backend/r74-remaster-trust-crm-filter-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r74-remaster-trust-crm-filter.md");
    expect(design).toContain("trust-edges-filter");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("trust-edges-filter");
  });

  it("wires TrustDoor filter without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/trust/TrustDoor.tsx");
    expect(door).toContain("trust-edges-filter");
    expect(door).toContain("edgesFilter");
    expect(door).not.toContain("@/app/features");
  });
});
