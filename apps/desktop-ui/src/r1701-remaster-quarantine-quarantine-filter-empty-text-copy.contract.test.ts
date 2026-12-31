import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R1701 remaster Quarantine quarantine filter empty text copy", () => {
  it("pins design · invent Pass not claimed · Matrix/Tor live deferred", () => {
    const design = readText("specs/backend/r1701-remaster-quarantine-quarantine-filter-empty-text-copy-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r1701-remaster-quarantine-quarantine-filter-empty-text-copy.md");
    expect(design).toContain("quarantine-filter-empty-text-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Tor Verified invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("quarantine-filter-empty-text-copy");
  });

  it("wires quarantine-filter-empty-text-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx");
    expect(door).toContain("quarantine-filter-empty-text-copy");
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("@/app/features");
  });
});
