import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R1759 remaster Continuity continuity passphrase label copy", () => {
  it("pins design · invent Pass not claimed · Matrix/Tor live deferred", () => {
    const design = readText("specs/backend/r1759-remaster-continuity-continuity-passphrase-label-copy-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r1759-remaster-continuity-continuity-passphrase-label-copy.md");
    expect(design).toContain("continuity-passphrase-label-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Tor Verified invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("continuity-passphrase-label-copy");
  });

  it("wires continuity-passphrase-label-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/continuity/ContinuityDoor.tsx");
    expect(door).toContain("continuity-passphrase-label-copy");
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("@/app/features");
    expect(door).not.toMatch(/onChange=\{\(event\) =>\s*<(?:button|Button)\b/);
  });
});
