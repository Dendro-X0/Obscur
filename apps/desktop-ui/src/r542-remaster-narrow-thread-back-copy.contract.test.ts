import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R542 remaster Narrow thread back copy", () => {
  it("pins design · Soft L3 invent not claimed", () => {
    const design = readText(
      "specs/backend/r542-remaster-narrow-thread-back-copy-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r542-remaster-narrow-thread-back-copy.md");
    expect(design).toContain("narrow-thread-back-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("narrow-thread-back-copy");
  });

  it("wires narrow-thread-back-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/private-trust/chrome/NarrowThreadHeader.tsx");
    expect(door).toContain("narrow-thread-back-copy");
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("@/app/features");
  });
});
