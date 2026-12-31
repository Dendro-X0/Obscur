import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R1840 remaster Quarantine quarantine text filter placeholder copy copy", () => {
  it("pins design · invent Pass not claimed · Matrix/Tor live deferred", () => {
    const design = readText("specs/backend/r1840-remaster-quarantine-quarantine-text-filter-placeholder-copy-copy-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r1840-remaster-quarantine-quarantine-text-filter-placeholder-copy-copy.md");
    expect(design).toContain("quarantine-text-filter-placeholder-copy-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("quarantine-text-filter-placeholder-copy-copy");
  });

  it("wires quarantine-text-filter-placeholder-copy-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx");
    expect(door).toContain("quarantine-text-filter-placeholder-copy-copy");
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("@/app/features");
  });
});
