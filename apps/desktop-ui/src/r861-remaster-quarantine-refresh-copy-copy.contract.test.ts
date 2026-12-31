import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R861 remaster Quarantine refresh copy copy", () => {
  it("pins design · Soft L3 invent not claimed", () => {
    const design = readText(
      "specs/backend/r861-remaster-quarantine-refresh-copy-copy-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r861-remaster-quarantine-refresh-copy-copy.md");
    expect(design).toContain("quarantine-refresh-copy-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Continuity invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("quarantine-refresh-copy-copy");
  });

  it("wires quarantine-refresh-copy-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx");
    expect(door).toContain("quarantine-refresh-copy-copy");
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("@/app/features");
  });
});
