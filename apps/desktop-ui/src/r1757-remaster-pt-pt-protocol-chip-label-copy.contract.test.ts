import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R1757 remaster Pt pt protocol chip label copy", () => {
  it("pins design · invent Pass not claimed · Matrix/Tor live deferred", () => {
    const design = readText("specs/backend/r1757-remaster-pt-pt-protocol-chip-label-copy-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r1757-remaster-pt-pt-protocol-chip-label-copy.md");
    expect(design).toContain("pt-protocol-chip-${chip.id}-label-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Tor Verified invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("pt-protocol-chip-${chip.id}-label-copy");
  });

  it("wires pt-protocol-chip-${chip.id}-label-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(door).toContain("pt-protocol-chip-${chip.id}-label-copy");
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("@/app/features");
  });
});
