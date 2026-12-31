/**
 * K59 / #2122 — L-BATCH: DmStore outbox due · OutboxDue→DmStore · T3 send outbox wire.
 * Soft L3 invent not claimed · Tor Verified not claimed · delivered invent not claimed · live home Pass not claimed.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K59 DmStore outbox due + T3 send wire", () => {
  it("pins design · L-BATCH · list/bump/remove · OutboxDue adapter · send wire", () => {
    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("3–5");

    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k59-dm-store-outbox-due-send-wire-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K59");
    expect(design).toContain("listOutboxDue");
    expect(design).toContain("wireT3SendOutbox");
    expect(design).toContain("OutboxDue");
    expect(design).not.toMatch(/Soft L3 invent\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/delivered invent\s*\*\*Pass\*\*/);

    const dmPorts = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/messaging/dm-store-ports.ts"),
      "utf8",
    );
    expect(dmPorts).toContain("listOutboxDue");
    expect(dmPorts).toContain("bumpOutboxAttempt");
    expect(dmPorts).toContain("removeOutbox");

    const nativeDm = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/messaging/native-dm-store-ports.ts"),
      "utf8",
    );
    expect(nativeDm).toContain("buildDmListOutboxDueRequest");
    expect(nativeDm).toContain("buildDmBumpOutboxAttemptRequest");
    expect(nativeDm).toContain("buildDmRemoveOutboxRequest");
    expect(nativeDm).not.toContain("@/app/features");

    const adapter = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/messaging/outbox-due-from-dm-store.ts"),
      "utf8",
    );
    expect(adapter).toContain("createOutboxDuePortsFromDmStore");

    const dueNative = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/settings/native-outbox-due-ports.ts"),
      "utf8",
    );
    expect(dueNative).toContain("createOutboxDuePortsFromDmStore");
    expect(dueNative).not.toContain("buildDmListOutboxDueRequest");

    const wire = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/messaging/wire-t3-send-outbox.ts"),
      "utf8",
    );
    expect(wire).toContain("wrapDeliverHomeEnvelopeWithOutbox");
    expect(wire).toContain("reconcileOutboxAfterT3Send");

    const nativeHome = readFileSync(
      join(REPO_ROOT, "apps/desktop-ui/src/private-trust/native-private-trust-ports.ts"),
      "utf8",
    );
    expect(nativeHome).toContain("wrapDeliverHomeEnvelopeWithOutbox");
    expect(nativeHome).toContain("reconcileOutboxAfterT3Send");
    expect(nativeHome).not.toContain("@/app/features");
  });
});
