import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("Soft L3 contact Pass (remaster CRM)", () => {
  it("pins remaster contact design + exclusive session persistence", () => {
    const design = readText("specs/backend/soft-l3-contact-pass-remaster-design-2026-11.md");
    const session = readText("apps/desktop-ui/src/trust/soft-l3-exclusive-session.ts");
    const local = readText("apps/desktop-ui/src/trust/soft-l3-dual-device-l2-local.ts");
    const steps = readText("scripts/lib/r18-soft-l3-mesh-leave-demote-steps.mjs");
    expect(design).toContain("Soft L3 contact Pass Landed");
    expect(design).toContain("Reconnect accept → trusted");
    expect(session).toContain("__OBSCUR_SOFT_L3_EXCLUSIVE__");
    expect(session).toContain("startSoftL3ExclusiveSession");
    expect(local).toContain("reconnectAcceptTrusted");
    expect(steps).toContain("acceptPendingPeer");
    expect(steps).toContain("reconnectAcceptTrusted");
  });

  it("keeps Soft L3 contact claim off PWA features dump", () => {
    const door = readText("apps/desktop-ui/src/trust/TrustDoor.tsx");
    const panel = readText("apps/desktop-ui/src/trust/SoftL3ExclusivePanel.tsx");
    expect(door).not.toContain("@/app/features");
    expect(panel).not.toContain("@/app/features");
    expect(door).toContain("Soft L3 contact");
  });
});
