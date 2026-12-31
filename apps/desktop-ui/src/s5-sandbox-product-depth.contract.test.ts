import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  S5_EXPORT_CONSENT_SOAK_PATH,
  S5_INBOUND_POLICY_SOAK_PATH,
  S5_QUARANTINE_PATH_SOAK_PATH,
  S5_VISUAL_STAMP,
} from "./quarantine/s5-sandbox-budgets";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("S5 Sandbox product depth · Landed L1 wire matrix", () => {
  it("design marks Landed · slices · soak paths · AV closed · retain plane", () => {
    const design = readText(
      "specs/backend/s5-sandbox-product-depth-design-2026-11.md",
    );
    expect(design).toContain("Landed");
    expect(design).toContain("S5a");
    expect(design).toContain("S5e");
    expect(design).toContain("verify:s5-sandbox");
    expect(design).toContain("QuarantinePorts");
    expect(design).toContain("L-NO-AV");
    expect(design).toContain("allowSystemOpen");
    expect(design).toContain("retained");
    expect(design).toMatch(/≠ .*invent|invent not claimed|AV/);
    expect(design).toContain(S5_EXPORT_CONSENT_SOAK_PATH);
    expect(design).toContain(S5_INBOUND_POLICY_SOAK_PATH);
    expect(design).toContain(S5_QUARANTINE_PATH_SOAK_PATH);
  });

  it("S5a live attach · composer → attachBytes · path plan", () => {
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const plan = readText("apps/desktop-ui/src/quarantine/inbound-media-quarantine.ts");
    expect(home).toContain("attachBytes");
    expect(home).toContain("quarantinePorts");
    expect(plan).toContain("planInboundMediaWrite");
    expect(plan).toContain("profiles/");
    expect(plan).toContain("quarantine");
    expect(home).not.toMatch(/from ["']@\/app\/features/);
  });

  it("S5b allowlisted preview · SVG/HTML deny · revoke", () => {
    const policy = readText("apps/desktop-ui/src/quarantine/inbound-media-policy.ts");
    const preview = readText("apps/desktop-ui/src/quarantine/inbound-media-preview.ts");
    const ports = readText("apps/desktop-ui/src/quarantine/ports.ts");
    expect(policy).toContain("svg");
    expect(policy).toContain("html");
    expect(policy).toContain("deny_extension");
    expect(preview).toContain("shouldAllowInboundMediaPreview");
    expect(ports).toContain("createPreviewObjectUrl");
    expect(ports).toContain("revokePreviewObjectUrl");
  });

  it("S5c consent export · no shell open", () => {
    const ports = readText("apps/desktop-ui/src/quarantine/ports.ts");
    expect(ports).toContain("exportItem");
    expect(ports).toContain("userConsentConfirmed");
    expect(ports).toContain("consent_required");
    expect(ports).toContain('allowSystemOpen: false');
  });

  it("S5d cross-profile · discard · CAS honesty", () => {
    const ports = readText("apps/desktop-ui/src/quarantine/ports.ts");
    const panel = readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx");
    expect(ports).toContain("cross_profile");
    expect(ports).toContain("discardItem");
    expect(ports).toContain("hasItem");
    expect(ports).toContain("readBytesById");
    expect(panel).toContain("productionDhtPass");
    expect(panel).toMatch(/≠ .*DHT|DHT Pass/);
  });

  it("S5e stamp + package verify + soak artifacts exist", () => {
    const panel = readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx");
    const rootPkg = readText("package.json");
    const uiPkg = readText("apps/desktop-ui/package.json");
    const exportConsent = readText(S5_EXPORT_CONSENT_SOAK_PATH);
    const policy = readText(S5_INBOUND_POLICY_SOAK_PATH);
    const pathPlan = readText(S5_QUARANTINE_PATH_SOAK_PATH);
    expect(panel).toContain(`data-obscur-visual={S5_VISUAL_STAMP}`);
    expect(S5_VISUAL_STAMP).toBe("s5");
    expect(rootPkg).toContain("\"verify:s5-sandbox\"");
    expect(uiPkg).toContain("s5-sandbox-product-depth.contract.test.ts");
    expect(exportConsent).toMatch(/consent|export/i);
    expect(policy).toMatch(/svg|html|deny/i);
    expect(pathPlan).toMatch(/planInboundMediaWrite|quarantine/i);
  });
});
