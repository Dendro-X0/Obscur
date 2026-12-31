import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("S2 Contacts / Trust lifecycle · design companion", () => {
  it("design is Active or Landed · slices · external gate · Soft L3 Fixed closed", () => {
    const design = readText(
      "specs/backend/s2-contacts-trust-lifecycle-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-s2-contacts-trust-lifecycle.md");
    expect(design).toMatch(/\*\*Active \(design\)\*\*|\*\*Landed \(L1\)\*\*/);
    expect(design).not.toContain("Active=false");
    expect(design).toContain("S2a");
    expect(design).toContain("S2b");
    expect(design).toContain("S2c");
    expect(design).toContain("S2d");
    expect(design).toContain("S2e");
    expect(design).toContain("TrustPorts");
    expect(design).toContain("L-DM-NEQ-CONTACT");
    expect(design).toContain("verify:s2-design");
    expect(design).toContain("viable-with-constraints");
    expect(design).toContain("Soft L3 Fixed");
    expect(design).toContain("no auto-resurrect");
    expect(spec).toContain("TrustDoor");
    expect(spec).not.toMatch(/from ["']@\/app\/features/);
  });

  it("TrustPorts + TrustDoor own CRM lifecycle — no MainShell import", () => {
    const ports = readText("apps/desktop-ui/src/trust/ports.ts");
    const door = readText("apps/desktop-ui/src/trust/TrustDoor.tsx");
    expect(ports).toContain("listEdges");
    expect(ports).toContain("sendTrustRequest");
    expect(ports).toContain("acceptTrustInvite");
    expect(ports).toContain("setBlocked");
    expect(ports).toContain("unblockPeer");
    expect(ports).toContain("leavePeer");
    expect(ports).toContain("mutePeer");
    expect(ports).toContain("setPeerLabel");
    expect(door).toContain("ingestTrustInvitePlaintext");
    expect(door).toContain("DM ≠ contact");
    expect(door).not.toMatch(/from ["']@\/app\/features/);
  });

  it("package verify:s2-design wires contract", () => {
    const rootPkg = readText("package.json");
    const uiPkg = readText("apps/desktop-ui/package.json");
    expect(rootPkg).toContain("\"verify:s2-design\"");
    expect(uiPkg).toContain("s2-contacts-trust-lifecycle-design.contract.test.ts");
  });
});
