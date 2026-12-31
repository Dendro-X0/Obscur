/**
 * K65 / #2128 — L-BATCH: TransportStorePorts + configured relays / checkpoints via store.
 * Soft L3 invent not claimed · live mesh Pass not claimed · Tor Verified not claimed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K65 TransportStorePorts + relay face wire", () => {
  it("pins design · L-BATCH · TransportStore · faces via store", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("3–5");

    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k65-transport-store-ports-relay-wire-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K65");
    expect(design).toContain("TransportStorePorts");
    expect(design).toContain("TRANSPORT_ENGINE_METHODS");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/live mesh Pass\s*\*\*Pass\*\*/);

    const ports = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/transport/transport-store-ports.ts"),
      "utf8",
    );
    expect(ports).toContain("listConfiguredRelayUrls");
    expect(ports).toContain("listRelayCheckpoints");
    expect(ports).toContain("upsertRelayCheckpoint");
    expect(ports).toContain("publishRelayEvent");

    const nativeStore = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/transport/native-transport-store-ports.ts"),
      "utf8",
    );
    expect(nativeStore).toContain("buildTransportListConfiguredRelayUrlsRequest");
    expect(nativeStore).toContain("buildTransportListRelayCheckpointsRequest");
    expect(nativeStore).toContain("buildTransportUpsertRelayCheckpointRequest");
    expect(nativeStore).toContain("buildTransportPublishRelayEventRequest");
    expect(nativeStore).not.toContain("@/app/features");

    const configured = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/settings/native-configured-relay-urls-ports.ts"),
      "utf8",
    );
    const checkpoints = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/settings/native-relay-checkpoints-ports.ts"),
      "utf8",
    );
    for (const face of [configured, checkpoints]) {
      expect(face).toContain("createNativeTransportStorePorts");
      expect(face).not.toContain("buildTransport");
      expect(face).not.toContain("@/app/features");
    }
  });
});
