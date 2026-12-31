/**
 * K67 / #2130 — L-BATCH: AuthStorePorts + private_dc deliver via TransportStore.
 * Soft L3 invent not claimed · Continuity invent not claimed · Tor Verified not claimed ·
 * auth via engine_invoke not claimed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K67 AuthStorePorts + private_dc TransportStore wire", () => {
  it("pins design · L-BATCH · AuthStore shell · deliver via TransportStore", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("3–5");

    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k67-auth-store-ports-private-dc-transport-wire-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K67");
    expect(design).toContain("AuthStorePorts");
    expect(design).toContain("TransportStorePorts");
    expect(design).toContain("shell");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).toContain("shell commands");
    expect(design).toContain("not `engine_invoke`");

    const authStore = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/auth/auth-store-ports.ts"),
      "utf8",
    );
    expect(authStore).toContain("getBootSnapshot");
    expect(authStore).toContain("unlockWithPassphrase");
    expect(authStore).toContain("lock");

    const nativeAuth = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/auth/native-auth-store-ports.ts"),
      "utf8",
    );
    expect(nativeAuth).toContain("auth_boot_snapshot");
    expect(nativeAuth).toContain("desktop_storage_at_rest_unlock_passphrase");
    expect(nativeAuth).toContain("desktop_storage_at_rest_lock");
    expect(nativeAuth).not.toContain("buildAuthGetBootSnapshotRequest");
    expect(nativeAuth).not.toContain("@/app/features");

    const unlock = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/auth/vite-passphrase-device-unlock.ts"),
      "utf8",
    );
    expect(unlock).toContain("createNativeAuthStorePorts");
    expect(unlock).not.toContain("@/app/features");

    const deliver = readFileSync(
      join(REPO_ROOT, "packages/obscur-private-trust-engine/src/host-private-dc-deliver.ts"),
      "utf8",
    );
    expect(deliver).toContain("publish");
    expect(deliver).not.toContain("buildTransportPublishRelayEventRequest");
    expect(deliver).not.toContain("HostEnginePort");

    const viteDc = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/vite-private-dc-session.ts"),
      "utf8",
    );
    expect(viteDc).toContain("createNativeTransportStorePorts");
    expect(viteDc).toContain("publishRelayEvent");
    expect(viteDc).not.toContain("@/app/features");
  });
});
