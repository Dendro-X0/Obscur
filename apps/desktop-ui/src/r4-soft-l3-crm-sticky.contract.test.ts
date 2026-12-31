import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

/**
 * R4 — remaster Soft L3 CRM sticky · hung-dial Soft L3 Fixed not claimed.
 */
describe("R4 Soft L3 CRM sticky contract", () => {
  it("pins R4 design claim language", () => {
    const design = readText("specs/backend/r4-soft-l3-crm-sticky-design-2026-11.md");
    expect(design).toContain("L-NO-RESURRECT");
    expect(design).toContain("unblockPeer");
    expect(design).toContain("leavePeer");
    expect(design).toContain("hung-dial Soft L3 Fixed");
    expect(design).toContain("verify:r4");
    expect(design).not.toMatch(/hung-dial Soft L3 Fixed\s*\*\*Pass\*\*/);
  });

  it("wires unblock/leave on ports and TrustDoor", () => {
    const ports = readText("apps/desktop-ui/src/trust/ports.ts");
    const lab = readText("apps/desktop-ui/src/trust/lab-trust-ports.ts");
    const native = readText("apps/desktop-ui/src/trust/native-trust-ports.ts");
    const door = readText("apps/desktop-ui/src/trust/TrustDoor.tsx");
    expect(ports).toContain("unblockPeer");
    expect(ports).toContain("leavePeer");
    expect(lab).toContain("unblockPeer");
    expect(lab).toContain("leavePeer");
    expect(native).toContain("unblockPeer");
    expect(native).toContain("leavePeer");
    expect(door).toContain("trust-unblock-");
    expect(door).toContain("trust-leave-");
    expect(door).toContain("no auto-resurrect");
    expect(door).not.toContain("@/app/features");
  });
});
