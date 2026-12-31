import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R1798 remaster Continuity continuity peer grant recipient placeholder copy copy", () => {
  it("pins design · invent Pass not claimed · Matrix/Tor live deferred", () => {
    const design = readText("specs/backend/r1798-remaster-continuity-continuity-peer-grant-recipient-placeholder-copy-copy-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r1798-remaster-continuity-continuity-peer-grant-recipient-placeholder-copy-copy.md");
    expect(design).toContain("continuity-peer-grant-recipient-placeholder-copy-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("continuity-peer-grant-recipient-placeholder-copy-copy");
  });

  it("wires continuity-peer-grant-recipient-placeholder-copy-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/continuity/ContinuityDoor.tsx");
    expect(door).toContain("continuity-peer-grant-recipient-placeholder-copy-copy");
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("@/app/features");
  });
});
