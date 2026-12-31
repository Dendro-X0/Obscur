import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R1609 remaster Trust trust add peer title copy", () => {
  it("pins design · Soft L3 invent not claimed · Continuity invent not claimed", () => {
    const design = readText("specs/backend/r1609-remaster-trust-trust-add-peer-title-copy-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r1609-remaster-trust-trust-add-peer-title-copy.md");
    expect(design).toContain("trust-add-peer-title-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("trust-add-peer-title-copy");
  });

  it("wires trust-add-peer-title-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/trust/TrustDoor.tsx");
    expect(door).toContain("trust-add-peer-title-copy");
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("@/app/features");
  });
});
