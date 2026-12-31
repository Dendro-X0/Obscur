import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R1369 remaster Quarantine preview img copy copy", () => {
  it("pins design · Soft L3 invent not claimed · AV invent not claimed", () => {
    const design = readText("specs/backend/r1369-remaster-quarantine-preview-img-copy-copy-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r1369-remaster-quarantine-preview-img-copy-copy.md");
    expect(design).toContain("quarantine-preview-img-copy-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/AV invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/video usable invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("quarantine-preview-img-copy-copy");
  });

  it("wires quarantine-preview-img-copy-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/quarantine/MediaPreviewLightbox.tsx");
    expect(door).toContain("quarantine-preview-img-copy-copy");
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("@/app/features");
  });
});
