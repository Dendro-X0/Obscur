/**
 * K58 / #2121 — L-BATCH: DmStore outbox · listMessages page · inbound refresh · delete unread.
 * Soft L3 invent not claimed · Tor Verified not claimed · live home Pass not claimed · delivered invent not claimed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K58 DmStore outbox + thread page + inbound refresh", () => {
  it("pins design · L-BATCH · outbox · beforeReceivedAt · applyInbound · delete unread", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("3–5");

    const design = readFileSync(
      join(
        REPO_ROOT,
        "specs/backend/k58-dm-store-outbox-thread-page-inbound-refresh-design-2026-11.md",
      ),
      "utf8",
    );
    expect(design).toContain("K58");
    expect(design).toContain("enqueueOutbox");
    expect(design).toContain("beforeReceivedAt");
    expect(design).toContain("applyInboundEnvelopesAndRefresh");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);

    const dmPorts = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/messaging/dm-store-ports.ts"),
      "utf8",
    );
    expect(dmPorts).toContain("enqueueOutbox");
    expect(dmPorts).toContain("getOutbox");
    expect(dmPorts).toContain("DmStoreOutboxRow");

    const nativeDm = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/messaging/native-dm-store-ports.ts"),
      "utf8",
    );
    expect(nativeDm).toContain("buildDmEnqueueOutboxRequest");
    expect(nativeDm).toContain("buildDmGetOutboxRequest");
    expect(nativeDm).not.toContain("@/app/features");

    const ports = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/ports.ts"),
      "utf8",
    );
    expect(ports).toContain("beforeReceivedAt");

    const nativeHome = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/native-private-trust-ports.ts"),
      "utf8",
    );
    expect(nativeHome).toContain("beforeReceivedAt");

    const apply = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/apply-inbound-envelopes-and-refresh.ts"),
      "utf8",
    );
    expect(apply).toContain("applyInboundEnvelopesAndRefresh");
    expect(apply).toContain("receiveInboundEnvelopes");

    const home = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx"),
      "utf8",
    );
    expect(home).toContain("applyInboundEnvelopesAndRefresh");
    expect(home).toContain("loadOlderThread");
    expect(home).toContain("beforeReceivedAt");
    expect(home).toContain("K58 — unread refresh after clear");
    expect(home).toContain("K58 — unread refresh after delete");
  });
});
