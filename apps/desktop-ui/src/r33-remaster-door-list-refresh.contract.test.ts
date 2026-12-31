import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R33 remaster door list refresh", () => {
  it("pins design · Soft L3 Fixed / multiparty / PWA dump not claimed", () => {
    const design = readText(
      "specs/backend/r33-remaster-door-list-refresh-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r33-remaster-door-list-refresh.md");
    expect(design).toContain("Refresh");
    expect(design).toContain("not claimed");
    expect(design).toContain("PWA dump");
    expect(design).not.toMatch(/Soft L3 Fixed\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-joined-refresh");
    expect(spec).toContain("storage-vault-index-refresh");
  });

  it("wires refresh without PWA dump or Soft L3 invent", () => {
    const groups = readText("apps/desktop-ui/src/groups/GroupsDoor.tsx");
    const storage = readText("apps/desktop-ui/src/storage/StorageDoor.tsx");
    expect(groups).toContain("groups-joined-refresh");
    expect(groups).toContain("refreshJoined");
    expect(groups).toContain("≠ PWA groups dump");
    expect(groups).not.toContain("@/app/features");
    expect(storage).toContain("storage-vault-index-refresh");
    expect(storage).toContain("refreshVaultIndex");
    expect(storage).toContain("productionDhtPass not claimed");
    expect(storage).not.toContain("@/app/features");
  });
});
