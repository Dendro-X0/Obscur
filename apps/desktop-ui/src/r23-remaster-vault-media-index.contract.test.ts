import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R23 remaster vault media index (read-only)", () => {
  it("pins design · Soft L3 Fixed / productionDhtPass not claimed", () => {
    const design = readText(
      "specs/backend/r23-remaster-vault-media-index-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r23-remaster-vault-media-index.md");
    expect(design).toContain("listIndex");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/productionDhtPass\s*\*\*Pass\*\*/);
    expect(spec).toContain("storage-vault-index");
    expect(spec).toContain("storage-vault-index-list");
  });

  it("wires prefer-native ports without PWA dump or DHT invent", () => {
    const native = readText(
      "apps/desktop-ui/src/storage/native-vault-media-index-ports.ts",
    );
    const door = readText("apps/desktop-ui/src/storage/StorageDoor.tsx");
    const app = readText("apps/desktop-ui/src/App.tsx");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(native).toContain("createNativePersistenceStorePorts");
    expect(native).toContain("listVaultMediaIndex");
    expect(native).not.toContain("buildPersistenceListVaultMediaIndexRequest");
    expect(door).toContain("vaultMediaIndexPorts");
    expect(door).toContain("storage-vault-index");
    expect(door).toContain("productionDhtPass not claimed");
    expect(door).not.toContain("@/app/features");
    expect(app).toContain("resolveDesktopUiVaultMediaIndexPorts");
    expect(app).toContain("vaultMediaIndexPorts={resolvedVaultMediaIndex.ports}");
    expect(home).toContain("vaultMediaIndexPorts");
    expect(home).not.toContain("@/app/features");
  });
});
