/**
 * K64 / #2127 — L-BATCH: PersistenceStorePorts + search/vault/call/wipe via store.
 * Soft L3 invent not claimed · productionDhtPass not claimed · Tor Verified not claimed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K64 PersistenceStorePorts + face wire", () => {
  it("pins design · L-BATCH · PersistenceStore · faces via store", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("3–5");

    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k64-persistence-store-ports-face-wire-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K64");
    expect(design).toContain("PersistenceStorePorts");
    expect(design).toContain("PERSISTENCE_ENGINE_METHODS");
    expect(design).not.toMatch(/productionDhtPass\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);

    const ports = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/persistence/persistence-store-ports.ts"),
      "utf8",
    );
    expect(ports).toContain("searchMessages");
    expect(ports).toContain("listVaultMediaIndex");
    expect(ports).toContain("upsertVaultMediaIndex");
    expect(ports).toContain("deleteVaultMediaIndex");
    expect(ports).toContain("deleteAllVaultMediaIndex");
    expect(ports).toContain("listCallRecords");
    expect(ports).toContain("upsertCallRecord");
    expect(ports).toContain("wipeProfileLocalData");

    const nativeStore = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/persistence/native-persistence-store-ports.ts"),
      "utf8",
    );
    expect(nativeStore).toContain("buildPersistenceSearchMessagesRequest");
    expect(nativeStore).toContain("buildPersistenceListVaultMediaIndexRequest");
    expect(nativeStore).toContain("buildPersistenceListCallRecordsRequest");
    expect(nativeStore).toContain("buildPersistenceWipeProfileLocalDataRequest");
    expect(nativeStore).not.toContain("@/app/features");

    const search = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/search/native-message-search-ports.ts"),
      "utf8",
    );
    const vault = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/storage/native-vault-media-index-ports.ts"),
      "utf8",
    );
    const calls = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/voice/native-call-records-ports.ts"),
      "utf8",
    );
    const wipe = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/settings/native-profile-wipe-ports.ts"),
      "utf8",
    );
    for (const face of [search, vault, calls, wipe]) {
      expect(face).toContain("createNativePersistenceStorePorts");
      expect(face).not.toContain("buildPersistence");
      expect(face).not.toContain("@/app/features");
    }
  });
});
