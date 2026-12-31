import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { createLabTorPorts } from "./tor/lab-tor-ports";
import { parseTorBrowserBridgeImport } from "./tor/tor-bridges";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R6h import Tor Browser bridges", () => {
  it("design + frontend spec lock honesty · no Tor Verified invent", () => {
    const design = readText("specs/backend/r6h-import-tb-bridges-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r6h-import-tb-bridges.md");
    expect(design).toContain("parseTorBrowserBridgeImport");
    expect(design).toContain("tb_import");
    expect(design).toContain("Tor Verified");
    expect(design).toMatch(/not\*\* claimed|≠ Tor Verified|Verified \*\*not\*\*/i);
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(spec).toContain("tor-bridges-import-tb");
    expect(spec).toContain("≠ Tor Verified");
  });

  it("panel exposes Import from Tor Browser without PWA feature imports", () => {
    const panel = readText("apps/desktop-ui/src/tor/TorPreferencePanel.tsx");
    const bridges = readText("apps/desktop-ui/src/tor/tor-bridges.ts");
    expect(panel).toContain('data-testid="tor-bridges-import-tb"');
    expect(panel).toContain('data-testid="tor-bridges-import-text"');
    expect(panel).toContain('data-testid="tor-bridges-import-file"');
    expect(panel).toContain("parseTorBrowserBridgeImport");
    expect(panel).toContain('data-testid="tor-bridges-obfs4"');
    expect(panel).toContain('data-testid="tor-bridges-snowflake"');
    expect(panel).not.toMatch(/from ["']@\/app\/features/);
    expect(bridges).toContain("parseTorBrowserBridgeImport");
    expect(bridges).toContain("tb_import");
  });

  it("lab ports persist tb_import without claiming Verified", () => {
    const prefs = `
user_pref("torbrowser.settings.bridges.bridge_strings.0", "obfs4 1.2.3.4:443 FINGERPRINT cert=x iat-mode=0");
user_pref("torbrowser.settings.bridges.enabled", true);
`;
    const parsed = parseTorBrowserBridgeImport(prefs);
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) {
      return;
    }
    const ports = createLabTorPorts({ profileId: `r6h-${Date.now()}` });
    const next = ports.setBridges(parsed.config);
    expect(next.useBridges).toBe(true);
    expect(next.source).toBe("tb_import");
    expect(next.lines.length).toBeGreaterThanOrEqual(1);
    expect(ports.getBridges().source).toBe("tb_import");
    expect(ports.getStatus().honesty.torVerifiedClaimed).toBe(false);
  });
});
