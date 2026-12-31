import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("S5 Sandbox product depth · design companion", () => {
  it("design is Active or Landed · slices · external gate · AV closed · retain plane", () => {
    const design = readText(
      "specs/backend/s5-sandbox-product-depth-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-s5-sandbox-product-depth.md");
    expect(design).toMatch(/\*\*Active \(design\)\*\*|\*\*Landed \(L1\)\*\*/);
    expect(design).not.toContain("Active=false");
    expect(design).toContain("S5a");
    expect(design).toContain("S5b");
    expect(design).toContain("S5c");
    expect(design).toContain("S5d");
    expect(design).toContain("S5e");
    expect(design).toContain("QuarantinePorts");
    expect(design).toContain("planInboundMediaWrite");
    expect(design).toContain("verify:s5-design");
    expect(design).toContain("viable-with-constraints");
    expect(design).toContain("L-NO-AV");
    expect(design).toContain("allowSystemOpen");
    expect(design).toContain("retained");
    expect(spec).toContain("QuarantinePanel");
    expect(spec).not.toMatch(/from ["']@\/app\/features/);
  });

  it("QuarantinePorts + policy + home attach exist — no MainShell · no system-open", () => {
    const ports = readText("apps/desktop-ui/src/quarantine/ports.ts");
    const plan = readText("apps/desktop-ui/src/quarantine/inbound-media-quarantine.ts");
    const panel = readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(ports).toContain("attachBytes");
    expect(ports).toContain("createPreviewObjectUrl");
    expect(ports).toContain("exportItem");
    expect(ports).toContain("userConsentConfirmed");
    expect(ports).toContain('allowSystemOpen: false');
    expect(ports).toContain("cross_profile");
    expect(plan).toContain("planInboundMediaWrite");
    expect(plan).toContain("allowSystemOpen: false");
    expect(panel).toContain("QuarantinePanel");
    expect(panel).not.toMatch(/from ["']@\/app\/features/);
    expect(home).toContain("attachBytes");
    expect(home).toContain("quarantinePorts");
    expect(home).not.toMatch(/from ["']@\/app\/features/);
  });

  it("package verify:s5-design wires contract", () => {
    const rootPkg = readText("package.json");
    const uiPkg = readText("apps/desktop-ui/package.json");
    expect(rootPkg).toContain("\"verify:s5-design\"");
    expect(uiPkg).toContain("s5-sandbox-product-depth-design.contract.test.ts");
  });
});
