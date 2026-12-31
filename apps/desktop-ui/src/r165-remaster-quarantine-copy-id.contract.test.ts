import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R165 remaster quarantine copy id", () => {
  it("pins design · Soft L3 / Continuity / wire self-send invent not claimed", () => {
    const design = readText(
      "specs/backend/r165-remaster-quarantine-copy-id-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r165-remaster-quarantine-copy-id.md");
    expect(design).toContain("quarantine-copy-id");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("quarantine-copy-id");
  });

  it("wires quarantine id copy without MainShell dump", () => {
    const panel = readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx");
    expect(panel).toContain("quarantine-copy-id");
    expect(panel).toContain("copyMessagePlaintext(item.id)");
    expect(panel).not.toContain("@/app/features");
  });
});
