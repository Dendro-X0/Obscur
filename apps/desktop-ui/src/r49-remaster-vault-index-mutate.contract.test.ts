import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R49 remaster vault index mutate", () => {
  it("pins design · DHT/AV invent not claimed", () => {
    const design = readText(
      "specs/backend/r49-remaster-vault-index-mutate-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r49-remaster-vault-index-mutate.md");
    expect(design).toContain("upsertRef");
    expect(design).toContain("deleteRef");
    expect(design).toContain("not claimed");
    expect(design).not.toMatch(/productionDhtPass\s*\*\*Pass\*\*/);
    expect(spec).toContain("storage-vault-index-remove");
    expect(spec).toContain("quarantine-index-vault");
  });

  it("wires vault mutate without PWA vault dump", () => {
    const ports = readText("apps/desktop-ui/src/storage/vault-media-index-ports.ts");
    const lab = readText("apps/desktop-ui/src/storage/lab-vault-media-index-ports.ts");
    const native = readText("apps/desktop-ui/src/storage/native-vault-media-index-ports.ts");
    const door = readText("apps/desktop-ui/src/storage/StorageDoor.tsx");
    const panel = readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx");
    expect(ports).toContain("upsertRef");
    expect(ports).toContain("deleteRef");
    expect(ports).toContain("buildCasVaultRemoteUrl");
    expect(lab).toContain("upsertRef");
    expect(native).toContain("createNativePersistenceStorePorts");
    expect(native).toContain("upsertVaultMediaIndex");
    expect(native).toContain("deleteVaultMediaIndex");
    expect(native).not.toContain("buildPersistenceUpsertVaultMediaIndexRequest");
    expect(native).not.toContain("buildPersistenceDeleteVaultMediaIndexRequest");
    expect(door).toContain("onIndexInVault");
    expect(door).toContain("storage-vault-index-remove");
    expect(door).toContain("productionDhtPass not claimed");
    expect(door).not.toContain("@/app/features");
    expect(panel).toContain("quarantine-index-vault");
  });
});
