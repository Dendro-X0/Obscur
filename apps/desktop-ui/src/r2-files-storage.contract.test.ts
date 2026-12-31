import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

/**
 * R2 — Files rail + quarantine repository · Soft L3 / AV not claimed.
 */
describe("R2 files / storage product", () => {
  it("pins R2 design and frontend spec", () => {
    const design = readText("specs/backend/r2-files-storage-product-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r2-files-storage.md");
    expect(design).toContain("L-FILES-DOOR");
    expect(design).toContain("L-QUARANTINE");
    expect(design).toContain("StorageDoor");
    expect(design).not.toMatch(/Soft L3 Fixed\s*\*\*Pass\*\*/);
    expect(spec).toContain("storage-door");
    expect(spec).toContain("product-door-tab-files");
  });

  it("wires Files door without PWA features imports", () => {
    const door = readText("apps/desktop-ui/src/storage/StorageDoor.tsx");
    const doors = readText("apps/desktop-ui/src/product/ProductDoors.tsx");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const panel = readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx");
    expect(door).toContain('data-testid="storage-door"');
    expect(door).toContain('data-testid="storage-attach"');
    expect(door).not.toContain("@/app/features");
    expect(doors).toContain('"files"');
    expect(doors).toContain('id: "files"');
    expect(home).toContain("StorageDoor");
    expect(home).toContain("files={doorNodes.files}");
    expect(panel).toContain('variant?: "thread" | "repository"');
    expect(panel).toContain("formatByteLength");
  });
});
