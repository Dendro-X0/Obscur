import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R142 remaster storage vault index filter clear", () => {
  it("pins design · Soft L3 / Continuity / productionDhtPass invent not claimed", () => {
    const design = readText(
      "specs/backend/r142-remaster-storage-vault-filter-clear-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r142-remaster-storage-vault-filter-clear.md");
    expect(design).toContain("storage-vault-index-filter-clear");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("storage-vault-index-filter-clear");
  });

  it("wires vault filter clear without MainShell dump", () => {
    const door = readText("apps/desktop-ui/src/storage/StorageDoor.tsx");
    expect(door).toContain("storage-vault-index-filter-clear");
    expect(door).toContain("setVaultFilter(\"\")");
    expect(door).not.toContain("@/app/features");
  });
});
