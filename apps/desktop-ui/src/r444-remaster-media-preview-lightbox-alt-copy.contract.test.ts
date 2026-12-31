import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R444 remaster Media preview lightbox alt copy", () => {
  it("pins design · Soft L3 invent not claimed", () => {
    const design = readText(
      "specs/backend/r444-remaster-media-preview-lightbox-alt-copy-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r444-remaster-media-preview-lightbox-alt-copy.md");
    expect(design).toContain("media-preview-lightbox-alt-copy");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/video usable invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("media-preview-lightbox-alt-copy");
  });

  it("wires media-preview-lightbox-alt-copy without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/quarantine/MediaPreviewLightbox.tsx");
    expect(door).toContain("media-preview-lightbox-alt-copy");
    expect(door).toContain("copyMessagePlaintext");
    expect(door).not.toContain("@/app/features");
  });
});
