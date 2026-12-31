import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R915 remaster Media kind filter copy status copy copy", () => {
  it("pins design · Soft L3 invent not claimed", () => {
    const design = readText("specs/backend/r915-remaster-media-kind-filter-copy-status-copy-copy-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r915-remaster-media-kind-filter-copy-status-copy-copy.md");
    expect(design).toContain("media-kind-filter-copy-status-copy-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/video usable invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("media-kind-filter-copy-status-copy-copy");
  });

  it("wires media-kind-filter-copy-status-copy-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/quarantine/MediaKindFilterBar.tsx");
    expect(door).toContain("media-kind-filter-copy-status-copy-copy");
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("@/app/features");
  });
});
