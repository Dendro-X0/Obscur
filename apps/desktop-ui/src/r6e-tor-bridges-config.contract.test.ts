import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { createLabTorPorts } from "./tor/lab-tor-ports";
import { normalizeBridgeLines } from "./tor/tor-bridges";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R6e Tor bridges config", () => {
  it("design + frontend spec lock honesty · no Tor Verified invent", () => {
    const design = readText("specs/backend/r6e-tor-bridges-config-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r6e-tor-bridges-config.md");
    const recovery = readText("docs/program/product-acceleration-recovery-2026-11.md");
    expect(design).toContain("verify:r6e");
    expect(design).toContain("Tor Verified");
    expect(design).toMatch(/not\*\* claimed|≠ Tor Verified|Verified \*\*not\*\*/i);
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(spec).toContain("tor-use-bridges");
    expect(spec).toContain("tor-bridge-lines");
    expect(recovery).toContain("R6e");
  });

  it("panel + ports expose bridges without PWA feature imports", () => {
    const panel = readText("apps/desktop-ui/src/tor/TorPreferencePanel.tsx");
    const ports = readText("apps/desktop-ui/src/tor/ports.ts");
    const lab = readText("apps/desktop-ui/src/tor/lab-tor-ports.ts");
    const gateway = readText("apps/desktop-ui/src/tor/gateway-tor-ports.ts");
    const manager = readText("apps/tor-gateway/src/tor_manager.rs");
    const http = readText("apps/tor-gateway/src/http.rs");
    expect(ports).toContain("getBridges");
    expect(ports).toContain("setBridges");
    expect(lab).toContain("setBridges");
    expect(gateway).toContain("/v1/tor/bridges");
    expect(panel).toContain('testId="tor-use-bridges"');
    expect(panel).toContain('data-testid="tor-bridge-lines"');
    expect(panel).toContain('data-testid="tor-bridges-save"');
    expect(panel).not.toMatch(/from ["']@\/app\/features/);
    expect(manager).toContain("render_bridges_torrc_appendix");
    expect(http).toContain("/v1/tor/bridges");
  });

  it("lab ports persist bridges and never claim Verified", () => {
    const ports = createLabTorPorts({ profileId: `r6e-${Date.now()}` });
    expect(ports.getBridges().useBridges).toBe(false);
    const next = ports.setBridges({
      useBridges: true,
      lines: normalizeBridgeLines("obfs4 9.9.9.9:443 fingerprint cert=z iat-mode=0"),
    });
    expect(next.useBridges).toBe(true);
    expect(next.lines).toHaveLength(1);
    expect(next.lines[0]).toMatch(/^Bridge obfs4 /);
    expect(ports.getStatus().honesty.torVerifiedClaimed).toBe(false);
  });
});
