import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R1642 remaster Pt narrow thread title copy copy", () => {
  it("pins design · Soft L3 invent not claimed · Continuity invent not claimed", () => {
    const design = readText("specs/backend/r1642-remaster-pt-narrow-thread-title-copy-copy-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r1642-remaster-pt-narrow-thread-title-copy-copy.md");
    expect(design).toContain("narrow-thread-title-copy-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("narrow-thread-title-copy-copy");
  });

  it("wires narrow-thread-title-copy-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/private-trust/chrome/NarrowThreadHeader.tsx");
    expect(door).toContain("narrow-thread-title-copy-copy");
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("@/app/features");
  });
});
