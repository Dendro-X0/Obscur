import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R35 remaster quarantine refresh", () => {
  it("pins design · Soft L3 Fixed / AV invent not claimed", () => {
    const design = readText(
      "specs/backend/r35-remaster-quarantine-refresh-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r35-remaster-quarantine-refresh.md");
    expect(design).toContain("Refresh");
    expect(design).toContain("not claimed");
    expect(design).toContain("onItemsChanged");
    expect(design).not.toMatch(/Soft L3 Fixed\s*\*\*Pass\*\*/);
    expect(spec).toContain("storage-quarantine-refresh");
  });

  it("wires refresh without PWA dump or Soft L3 invent", () => {
    const door = readText("apps/desktop-ui/src/storage/StorageDoor.tsx");
    expect(door).toContain("storage-quarantine-refresh");
    expect(door).toContain("onItemsChanged");
    expect(door).toContain("≠ AV invent");
    expect(door).toContain("Soft L3 paused");
    expect(door).not.toContain("@/app/features");
  });
});
