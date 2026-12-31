import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R72 remaster vault / search polish", () => {
  it("pins design · Soft L3 / Continuity / productionDhtPass invent not claimed", () => {
    const design = readText(
      "specs/backend/r72-remaster-vault-search-polish-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r72-remaster-vault-search-polish.md");
    expect(design).toContain("filterVaultMediaIndexRows");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(spec).toContain("storage-vault-index-filter");
    expect(spec).toContain("message-search-clear");
  });

  it("wires vault filter + search clear without MainShell dump", () => {
    const helper = readText("apps/desktop-ui/src/storage/filter-vault-media-index.ts");
    const door = readText("apps/desktop-ui/src/storage/StorageDoor.tsx");
    const panel = readText("apps/desktop-ui/src/search/MessageSearchPanel.tsx");
    expect(helper).toContain("filterVaultMediaIndexRows");
    expect(helper).toContain("≠ Soft L3 invent");
    expect(door).toContain("storage-vault-index-filter");
    expect(door).toContain("filterVaultMediaIndexRows");
    expect(panel).toContain("message-search-clear");
    expect(door).not.toContain("@/app/features");
    expect(panel).not.toContain("@/app/features");
  });
});
