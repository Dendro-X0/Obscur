import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("M1e stranger CDP contract", () => {
  it("pins M1e design ladder and Soft L3 non-claim", () => {
    const design = readText("specs/backend/m1e-stranger-cdp-design-2026-11.md");
    expect(design).toContain("L-M1-EXIT");
    expect(design).toContain("Packaged");
    expect(design).toContain("private-trust-home");
    expect(design).toContain("trust-door");
    expect(design).toContain("quarantine-honesty");
    expect(design).not.toMatch(/Soft L3 Fixed\s*\*\*Pass\*\*/);
  });

  it("pins remaster selectors for stranger CDP soak", () => {
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    const composer = readText("apps/desktop-ui/src/private-trust/chrome/ComposerView.tsx");
    const quarantine = readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx");
    const trust = readText("apps/desktop-ui/src/trust/TrustDoor.tsx");
    const auth = readText("apps/desktop-ui/src/auth/AuthDoor.tsx");
    const doors = readText("apps/desktop-ui/src/product/ProductDoors.tsx");
    const session = readText("apps/desktop-ui/src/private-trust/PrivateHomeSessionDoor.tsx");
    const soak = readText("scripts/m1e-stranger-cdp-soak.mjs");

    expect(home).toContain('data-testid="private-trust-home"');
    expect(home).toContain("QuarantinePanel");
    expect(composer).toContain('data-testid="composer-attach"');
    expect(quarantine).toContain('data-testid="quarantine-honesty"');
    expect(trust).toContain('data-testid="trust-door"');
    expect(trust).toContain("TrustAddPeerDialog");
    const addPeer = readText("apps/desktop-ui/src/trust/TrustAddPeerDialog.tsx");
    expect(addPeer).toContain('data-testid="trust-add-trusted"');
    expect(addPeer).toContain('data-testid="trust-send-invite"');
    expect(auth).toContain('data-testid="auth-door-create"');
    expect(auth).toContain('data-testid="auth-create-submit"');
    expect(doors).toContain('data-testid="product-doors"');
    // Stranger Trust path lives under Network · rail has no Trust door id.
    expect(doors).toContain('"network"');
    expect(doors).toContain("active === \"network\"");
    const en = readText("apps/desktop-ui/src/i18n/locales/en.json");
    expect(en).toContain('"doors.network": "Network"');
    const rail = readText("apps/desktop-ui/src/donor/ProductDoorsRail.tsx");
    expect(rail).toContain("product-door-tab-${door.id}");
    expect(rail).toContain('data-testid={`product-door-tab-${door.id}`}');
    expect(session).toContain('data-testid="private-home-session-door"');
    expect(session).toContain('data-testid="home-session-save"');
    expect(soak).toContain("m1e-stranger-cdp-soak-latest");
    expect(soak).toContain("Soft L3 Fixed");
    expect(home).not.toContain("@/app/features");
  });
});
