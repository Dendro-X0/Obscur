import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R1100 remaster Trust door copy", () => {
  it("pins design · Soft L3 invent not claimed · Continuity invent not claimed", () => {
    const design = readText("specs/backend/r1100-remaster-trust-door-copy-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r1100-remaster-trust-door-copy.md");
    expect(design).toContain("trust-door-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("trust-door-copy");
  });

  it("wires trust-door-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/trust/TrustDoor.tsx");
    expect(door).toContain('trust-door-copy');
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("@/app/features");
  });
});
