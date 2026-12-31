/**
 * K63 / #2126 — L-BATCH: DrStorePorts + native DrSessionMeta via DrStore.
 * Soft L3 invent not claimed · Olm invent not claimed · session_blob not on Settings list.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K63 DrStorePorts + DrSessionMeta wire", () => {
  it("pins design · L-BATCH · DrStore · native meta via drStore", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("3–5");

    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k63-dr-store-ports-meta-wire-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K63");
    expect(design).toContain("DrStorePorts");
    expect(design).toContain("listMeta");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/Olm invent\s*\*\*Pass\*\*/);

    const ports = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/settings/dr-store-ports.ts"),
      "utf8",
    );
    expect(ports).toContain("DrStorePorts");
    expect(ports).toContain("listMeta");
    expect(ports).toContain("get");
    expect(ports).toContain("upsert");
    expect(ports).toContain("delete");
    expect(ports).toContain("never returns session_blob");

    const nativeDr = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/settings/native-dr-store-ports.ts"),
      "utf8",
    );
    expect(nativeDr).toContain("buildPrivateTrustListDrSessionsRequest");
    expect(nativeDr).toContain("buildPrivateTrustGetDrSessionRequest");
    expect(nativeDr).toContain("buildPrivateTrustUpsertDrSessionRequest");
    expect(nativeDr).toContain("buildPrivateTrustDeleteDrSessionRequest");
    expect(nativeDr).not.toContain("@/app/features");

    const nativeMeta = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/settings/native-dr-session-meta-ports.ts"),
      "utf8",
    );
    expect(nativeMeta).toContain("createNativeDrStorePorts");
    expect(nativeMeta).toContain("createDrSessionMetaPortsFromDrStore");
    expect(nativeMeta).not.toContain("buildPrivateTrustListDrSessionsRequest");
    expect(nativeMeta).not.toContain("@/app/features");
  });
});
