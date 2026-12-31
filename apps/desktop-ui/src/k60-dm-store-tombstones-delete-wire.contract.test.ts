/**
 * K60 / #2123 — L-BATCH: DmStore tombstones · Settings→DmStore · delete insert wire.
 * Soft L3 invent not claimed · Tor Verified not claimed · peer remote wipe not claimed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K60 DmStore tombstones + delete wire", () => {
  it("pins design · L-BATCH · tombstone methods · adapter · delete wire", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("3–5");

    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k60-dm-store-tombstones-delete-wire-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K60");
    expect(design).toContain("listTombstones");
    expect(design).toContain("insertTombstone");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);

    const dmPorts = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/messaging/dm-store-ports.ts"),
      "utf8",
    );
    expect(dmPorts).toContain("listTombstones");
    expect(dmPorts).toContain("insertTombstones");
    expect(dmPorts).toContain("deleteAllTombstones");
    expect(dmPorts).toContain("DmStoreTombstoneRow");

    const nativeDm = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/messaging/native-dm-store-ports.ts"),
      "utf8",
    );
    expect(nativeDm).toContain("buildDmListTombstonesRequest");
    expect(nativeDm).toContain("buildDmInsertTombstoneRequest");
    expect(nativeDm).toContain("buildDmDeleteAllTombstonesRequest");
    expect(nativeDm).not.toContain("@/app/features");

    const adapter = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/messaging/dm-tombstones-from-dm-store.ts"),
      "utf8",
    );
    expect(adapter).toContain("createDmTombstonesPortsFromDmStore");

    const dueNative = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/settings/native-dm-tombstones-ports.ts"),
      "utf8",
    );
    expect(dueNative).toContain("createDmTombstonesPortsFromDmStore");
    expect(dueNative).not.toContain("buildDmListTombstonesRequest");

    const nativeHome = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/native-private-trust-ports.ts"),
      "utf8",
    );
    expect(nativeHome).toContain("insertTombstones");
    expect(nativeHome).toContain("insertTombstone");
    expect(nativeHome).toContain("K50/K60");
    expect(nativeHome).not.toContain("@/app/features");
  });
});
