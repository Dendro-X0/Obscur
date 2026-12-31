import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R94 remaster vault index sort", () => {
  it("pins design · Soft L3 / productionDhtPass invent not claimed", () => {
    const design = readText(
      "specs/backend/r94-remaster-vault-index-sort-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r94-remaster-vault-index-sort.md");
    expect(design).toContain("storage-vault-index-sort");
    expect(design).toContain("sortVaultMediaIndexRows");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("storage-vault-index-sort");
  });

  it("wires vault sort without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/storage/StorageDoor.tsx");
    expect(door).toContain("storage-vault-index-sort");
    expect(door).toContain("sortVaultMediaIndexRows");
    expect(door).not.toContain("@/app/features");
  });
});
