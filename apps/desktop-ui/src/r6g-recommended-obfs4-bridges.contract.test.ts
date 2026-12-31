import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { createLabTorPorts } from "./tor/lab-tor-ports";
import { applyObfs4Preset } from "./tor/tor-bridges";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R6g recommended obfs4 bridges", () => {
  it("design + frontend spec lock honesty · no Tor Verified invent", () => {
    const design = readText("specs/backend/r6g-recommended-obfs4-bridges-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r6g-recommended-obfs4-bridges.md");
    expect(design).toContain("applyObfs4Preset");
    expect(design).toContain("Tor Verified");
    expect(design).toMatch(/not\*\* claimed|≠ Tor Verified|Verified \*\*not\*\*/i);
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(spec).toContain("tor-bridges-obfs4");
    expect(spec).toContain("≠ Tor Verified");
  });

  it("panel exposes Use recommended bridges without PWA feature imports", () => {
    const panel = readText("apps/desktop-ui/src/tor/TorPreferencePanel.tsx");
    const bridges = readText("apps/desktop-ui/src/tor/tor-bridges.ts");
    expect(panel).toContain('data-testid="tor-bridges-obfs4"');
    expect(panel).toContain("applyObfs4Preset");
    expect(panel).toContain('data-testid="tor-bridges-snowflake"');
    expect(panel).toContain('data-testid="tor-bridges-save"');
    expect(panel).not.toMatch(/from ["']@\/app\/features/);
    expect(bridges).toContain("TOR_BROWSER_OBFS4_BRIDGE_LINES");
    expect(bridges).toContain("applyObfs4Preset");
  });

  it("lab ports apply recommended obfs4 without claiming Verified", () => {
    const ports = createLabTorPorts({ profileId: `r6g-${Date.now()}` });
    const next = ports.setBridges(applyObfs4Preset());
    expect(next.useBridges).toBe(true);
    expect(next.source).toBe("obfs4");
    expect(next.lines.length).toBeGreaterThanOrEqual(1);
    expect(ports.getBridges().source).toBe("obfs4");
    expect(ports.getStatus().honesty.torVerifiedClaimed).toBe(false);
  });
});
