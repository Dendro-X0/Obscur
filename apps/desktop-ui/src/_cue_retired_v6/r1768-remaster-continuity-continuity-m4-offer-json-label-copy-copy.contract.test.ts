import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R1768 remaster Continuity continuity m4 offer json label copy copy", () => {
  it("pins design · invent Pass not claimed · Matrix/Tor live deferred", () => {
    const design = readText("specs/backend/r1768-remaster-continuity-continuity-m4-offer-json-label-copy-copy-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r1768-remaster-continuity-continuity-m4-offer-json-label-copy-copy.md");
    expect(design).toContain("continuity-m4-offer-json-label-copy-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Tor Verified invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("continuity-m4-offer-json-label-copy-copy");
  });

  it("wires continuity-m4-offer-json-label-copy-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/continuity/ContinuityDoor.tsx");
    expect(door).toContain("continuity-m4-offer-json-label-copy-copy");
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("@/app/features");
    expect(door).not.toMatch(/onChange=\{\(event\) =>\s*<(?:button|Button)\b/);
  });
});
