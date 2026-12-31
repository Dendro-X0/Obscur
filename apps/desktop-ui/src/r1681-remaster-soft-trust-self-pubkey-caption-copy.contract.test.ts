import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R1681 remaster Soft trust self pubkey caption copy", () => {
  it("pins design · invent Pass not claimed", () => {
    const design = readText("specs/backend/r1681-remaster-soft-trust-self-pubkey-caption-copy-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r1681-remaster-soft-trust-self-pubkey-caption-copy.md");
    expect(design).toContain("trust-self-pubkey-caption-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Olm invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Tor Verified invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/AV invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("trust-self-pubkey-caption-copy");
  });

  it("wires trust-self-pubkey-caption-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/trust/TrustDoor.tsx");
    expect(door).toContain("trust-self-pubkey-caption-copy");
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("@/app/features");
  });
});
