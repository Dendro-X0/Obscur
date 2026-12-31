import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R1727 remaster Continuity continuity peer grants empty copy", () => {
  it("pins design · invent Pass not claimed · Matrix/Tor live deferred", () => {
    const design = readText("specs/backend/r1727-remaster-continuity-continuity-peer-grants-empty-copy-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r1727-remaster-continuity-continuity-peer-grants-empty-copy.md");
    expect(design).toContain("continuity-peer-grants-empty-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Tor Verified invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("continuity-peer-grants-empty-copy");
  });

  it("wires continuity-peer-grants-empty-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/continuity/ContinuityDoor.tsx");
    expect(door).toContain("continuity-peer-grants-empty-copy");
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("@/app/features");
  });
});
