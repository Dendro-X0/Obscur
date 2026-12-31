import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R253 remaster Soft L3 exclusive error copy", () => {
  it("pins design · Soft L3 invent not claimed", () => {
    const design = readText(
      "specs/backend/r253-remaster-soft-l3-exclusive-error-copy-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r253-remaster-soft-l3-exclusive-error-copy.md");
    expect(design).toContain("soft-l3-exclusive-error-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("soft-l3-exclusive-error-copy");
  });

  it("wires soft-l3-exclusive-error-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/trust/SoftL3ExclusivePanel.tsx");
    expect(door).toContain("soft-l3-exclusive-error-copy");
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("@/app/features");
  });
});
