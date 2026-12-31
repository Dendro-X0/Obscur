import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R1852 remaster Pt pt protocol chips aria label copy copy", () => {
  it("pins design · invent Pass not claimed · Matrix/Tor live deferred", () => {
    const design = readText("specs/backend/r1852-remaster-pt-pt-protocol-chips-aria-label-copy-copy-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r1852-remaster-pt-pt-protocol-chips-aria-label-copy-copy.md");
    expect(design).toContain("pt-protocol-chips-aria-label-copy-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("pt-protocol-chips-aria-label-copy-copy");
  });

  it("wires pt-protocol-chips-aria-label-copy-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(door).toContain("pt-protocol-chips-aria-label-copy-copy");
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("@/app/features");
  });
});
