import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R1002 remaster Pt delivery honesty copy copy", () => {
  it("pins design · Soft L3 invent not claimed · Tor Verified invent not claimed", () => {
    const design = readText("specs/backend/r1002-remaster-pt-delivery-honesty-copy-copy-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r1002-remaster-pt-delivery-honesty-copy-copy.md");
    expect(design).toContain("pt-delivery-honesty-copy-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Tor Verified invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("pt-delivery-honesty-copy-copy");
  });

  it("wires pt-delivery-honesty-copy-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(door).toContain("pt-delivery-honesty-copy-copy");
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("@/app/features");
  });
});
