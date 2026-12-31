/**
 * K57 / #2120 — L-BATCH: inbound receiveEnvelopes + home list merge + send unread refresh.
 * Soft L3 invent not claimed · Tor Verified not claimed · live home Pass not claimed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K57 remaster inbound + home list batch", () => {
  it("pins design · L-BATCH · merge · receiveInboundEnvelopes · send refresh unread", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("3–5");

    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k57-remaster-inbound-and-home-list-batch-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K57");
    expect(design).toContain("receiveInboundEnvelopes");
    expect(design).toContain("merge");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);

    const merge = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/merge-private-trust-home-list.ts"),
      "utf8",
    );
    expect(merge).toContain("mergePrivateTrustHomeList");
    expect(merge).toContain("keep every port row");

    const ports = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/ports.ts"),
      "utf8",
    );
    expect(ports).toContain("receiveInboundEnvelopes");

    const native = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/native-private-trust-ports.ts"),
      "utf8",
    );
    expect(native).toContain("receiveInboundEnvelopes");
    expect(native).toContain("receiveInboundEnvelopesBatch");
    expect(native).not.toContain("@/app/features");

    const lab = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/lab-private-trust-ports.ts"),
      "utf8",
    );
    expect(lab).toContain("receiveInboundEnvelopes");

    const home = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx"),
      "utf8",
    );
    expect(home).toContain("mergePrivateTrustHomeList");
    expect(home).toContain("refreshUnreadIds(props.ports, settingsProfileId, setUnreadIds)");
  });
});
