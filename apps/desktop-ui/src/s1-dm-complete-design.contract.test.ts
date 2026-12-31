import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("S1 DM complete · Active design (≠ impl)", () => {
  it("design is Active · slices · external gate · no invent Pass", () => {
    const design = readText("specs/backend/s1-dm-complete-design-2026-11.md");
    const spec = readText("docs/frontend-spec-s1-dm-complete.md");
    expect(design).toMatch(/\*\*Active \(design\)\*\*|\*\*Landed \(L1\)\*\*/);
    expect(design).not.toContain("Active=false");
    expect(design).toContain("S1a");
    expect(design).toContain("S1b");
    expect(design).toContain("S1c");
    expect(design).toContain("S1d");
    expect(design).toContain("S1e");
    expect(design).toContain("PrivateTrustHomePorts");
    expect(design).toContain("DmStorePorts");
    expect(design).toContain("accepted ≠ delivered");
    expect(design).toContain("verify:s1-dm");
    expect(design).toContain("viable-with-constraints");
    expect(design).toContain("MainShell");
    expect(spec).toContain("ComposerView");
    expect(spec).not.toMatch(/from ["']@\/app\/features/);
  });

  it("ports surface still owns send/list/mark — face must not invent MainShell import", () => {
    const ports = readText("apps/desktop-ui/src/private-trust/ports.ts");
    const dmStore = readText("apps/desktop-ui/src/messaging/dm-store-ports.ts");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(ports).toContain("sendDm");
    expect(ports).toContain("listMessages");
    expect(ports).toContain("ensurePeerConversation");
    expect(ports).toContain("markConversationRead");
    expect(dmStore).toContain("getThread");
    expect(dmStore).toContain("enqueueOutbox");
    expect(home).toContain("sendDm");
    expect(home).toContain("Accepted by home (≠ delivered)");
    expect(home).not.toMatch(/from ["']@\/app\/features/);
  });

  it("package verify:s1-dm-design wires contract", () => {
    const rootPkg = readText("package.json");
    const uiPkg = readText("apps/desktop-ui/package.json");
    expect(rootPkg).toContain("\"verify:s1-dm-design\"");
    expect(uiPkg).toContain("s1-dm-complete-design.contract.test.ts");
  });
});
