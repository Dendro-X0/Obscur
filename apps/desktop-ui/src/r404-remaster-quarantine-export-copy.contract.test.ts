import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R404 remaster Quarantine export copy", () => {
  it("pins design · Soft L3 invent not claimed", () => {
    const design = readText(
      "specs/backend/r404-remaster-quarantine-export-copy-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r404-remaster-quarantine-export-copy.md");
    expect(design).toContain("quarantine-export-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("quarantine-export-copy");
  });

  it("wires quarantine-export-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx");
    expect(door).toContain("quarantine-export-copy");
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("@/app/features");
  });
});
