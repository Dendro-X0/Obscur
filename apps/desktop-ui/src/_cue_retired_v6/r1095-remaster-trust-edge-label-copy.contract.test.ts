import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R1095 remaster Trust edge label copy", () => {
  it("pins design · Soft L3 invent not claimed · Continuity invent not claimed", () => {
    const design = readText("specs/backend/r1095-remaster-trust-edge-label-copy-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r1095-remaster-trust-edge-label-copy.md");
    expect(design).toContain("trust-edge-label-${row.peerPubkey}-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("trust-edge-label-${row.peerPubkey}-copy");
  });

  it("wires trust-edge-label-${row.peerPubkey}-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/trust/TrustDoor.tsx");
    expect(door).toContain('`trust-edge-label-${row.peerPubkey}-copy`');
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("@/app/features");
  });
});
