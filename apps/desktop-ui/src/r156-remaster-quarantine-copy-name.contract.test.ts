import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R156 remaster quarantine copy file name", () => {
  it("pins design · Soft L3 / Continuity / wire self-send invent not claimed", () => {
    const design = readText(
      "specs/backend/r156-remaster-quarantine-copy-name-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r156-remaster-quarantine-copy-name.md");
    expect(design).toContain("quarantine-copy-name");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("quarantine-copy-name");
  });

  it("wires quarantine copy name without MainShell dump", () => {
    const panel = readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx");
    expect(panel).toContain("quarantine-copy-name");
    expect(panel).toContain("copyMessagePlaintext(item.fileName)");
    expect(panel).not.toContain("@/app/features");
  });
});
