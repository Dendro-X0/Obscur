import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("M1 remaster product depth", () => {
  it("pins M1 design with M1d next band exit and Soft L3 not Pass", () => {
    const design = readText("specs/backend/m1-remaster-product-depth-design-2026-11.md");
    expect(design).toContain("M1d");
    expect(design).toContain("Quarantine");
    expect(design).toContain("L-REMASTER-OWNER");
    expect(design).not.toMatch(/Soft L3 Fixed\s*\*\*Pass\*\*/);
    const m1d = readText("specs/backend/m1d-quarantine-remaster-ui-design-2026-11.md");
    expect(m1d).toContain("QuarantinePorts");
    expect(m1d).toContain("L-NO-SYSTEM-OPEN");
  });

  it("wires M1a TrustDoor sections without pwa feature imports", () => {
    const trust = readText("apps/desktop-ui/src/trust/TrustDoor.tsx");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(trust).toContain("trust-section-${id}");
    expect(trust).toContain("mutePeer");
    expect(trust).toContain("selfPubkey");
    expect(trust).toContain('renderSection("pending"');
    expect(trust).toContain("trust-section-pending-sent");
    expect(trust).toContain("trust-edge-list-pending-sent");
    expect(trust).not.toContain("@/app/features");
    expect(home).toContain("selfPubkey={props.selfPubkey}");
  });

  it("wires M1b Settings sections + Private home compose", () => {
    const settings = readText("apps/desktop-ui/src/settings/SettingsDoor.tsx");
    expect(settings).toContain('data-testid="settings-section-identity"');
    expect(settings).toContain('data-testid="settings-section-privacy"');
    expect(settings).toContain('data-testid="settings-section-private-home"');
    expect(settings).toContain('data-testid="settings-section-network"');
    expect(settings).toContain("PrivateHomeSessionDoor");
    expect(settings).toContain('data-testid="settings-honesty"');
    expect(settings).not.toContain("@/app/features");
    expect(settings).toContain("≠ Tor Verified");
  });

  it("wires M1c conversation filter · peer header · delivery honesty", () => {
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain('data-testid="conversation-filter"');
    expect(home).toContain('data-testid="pt-peer-header"');
    expect(home).toContain('data-testid="pt-delivery-honesty"');
    expect(home).toContain("accepted ≠ delivered");
    expect(home).not.toContain("@/app/features");
  });

  it("wires M1d quarantine attach · panel · no pwa feature imports", () => {
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const composer = readText("apps/desktop-ui/src/private-trust/chrome/ComposerView.tsx");
    const panel = readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx");
    const app = readText("apps/desktop-ui/src/App.tsx");
    expect(home).toContain("quarantinePorts");
    expect(home).toContain("QuarantinePanel");
    expect(home).toContain('data-testid="quarantine-file-input"');
    expect(home).not.toContain("@/app/features");
    expect(composer).toContain('data-testid="composer-attach"');
    expect(panel).toContain('data-testid="quarantine-panel"');
    // Export consent moved to QuarantineConsentDialog · panel still mounts it.
    expect(panel).toContain("QuarantineConsentDialog");
    const consent = readText("apps/desktop-ui/src/quarantine/QuarantineConsentDialog.tsx");
    expect(consent).toContain('contentTestId={isExport ? "quarantine-export-confirm"');
    expect(panel).toContain("≠ AV");
    expect(panel).not.toContain("@/app/features");
    expect(app).toContain("createNativeQuarantinePorts");
    expect(app).toContain("resolveDesktopUiQuarantinePorts");
    expect(app).toContain("labQuarantinePorts");
    expect(app).toContain("remasterQuarantine");
    expect(app).toContain("quarantinePorts={resolvedQuarantine.ports}");
  });
});
