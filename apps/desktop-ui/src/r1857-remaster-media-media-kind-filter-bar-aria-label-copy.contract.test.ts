import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R1857 remaster Media media kind filter bar aria label copy", () => {
  it("pins design · invent Pass not claimed · Matrix/Tor live deferred", () => {
    const design = readText("specs/backend/r1857-remaster-media-media-kind-filter-bar-aria-label-copy-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r1857-remaster-media-media-kind-filter-bar-aria-label-copy.md");
    expect(design).toContain("media-kind-filter-bar-aria-label-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("media-kind-filter-bar-aria-label-copy");
  });

  it("wires media-kind-filter-bar-aria-label-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/quarantine/MediaKindFilterBar.tsx");
    expect(door).toContain("media-kind-filter-bar-aria-label-copy");
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("@/app/features");
  });
});
