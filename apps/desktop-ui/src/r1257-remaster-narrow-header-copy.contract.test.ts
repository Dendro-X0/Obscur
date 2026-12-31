import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R1257 remaster Narrow header copy", () => {
  it("pins design · Soft L3 invent not claimed · Continuity invent not claimed", () => {
    const design = readText("specs/backend/r1257-remaster-narrow-header-copy-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r1257-remaster-narrow-header-copy.md");
    expect(design).toContain("narrow-thread-header-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("narrow-thread-header-copy");
  });

  it("wires narrow-thread-header-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/private-trust/chrome/NarrowThreadHeader.tsx");
    expect(door).toContain("narrow-thread-header-copy");
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("@/app/features");
  });
});
