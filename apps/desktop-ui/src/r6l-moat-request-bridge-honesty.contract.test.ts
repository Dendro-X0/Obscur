import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { describeMoatRequestHonesty, MOAT_CLAIMABLE } from "./tor/tor-moat-honesty";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R6l Moat request honesty stub (Cut B)", () => {
  it("design + frontend spec lock honesty · Moat Pass PARKED", () => {
    const design = readText(
      "specs/backend/r6l-moat-request-bridge-feasibility-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r6l-moat-request-bridge-honesty.md");
    expect(design).toContain("describeMoatRequestHonesty");
    expect(design).toContain("PARK");
    expect(design).toContain("moatClaimable");
    expect(design).toMatch(/Moat Pass \*\*not\*\*|Moat Pass PARKED|≠ Moat Pass/i);
    expect(design).not.toMatch(/Moat Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("tor-bridges-request-moat");
    expect(spec).toContain("≠ Moat Pass");
  });

  it("panel exposes Request-a-bridge honesty without PWA features or BridgeDB client", () => {
    const panel = readText("apps/desktop-ui/src/tor/TorPreferencePanel.tsx");
    const helper = readText("apps/desktop-ui/src/tor/tor-moat-honesty.ts");
    expect(panel).toContain('data-testid="tor-bridges-request-moat"');
    expect(panel).toContain("describeMoatRequestHonesty");
    expect(panel).toContain("onRequestMoatHonesty");
    expect(panel).not.toMatch(/from ["']@\/app\/features/);
    expect(helper).toContain("MOAT_CLAIMABLE");
    expect(helper).toContain("bridges.torproject.org");
    expect(helper).not.toMatch(/\bXMLHttpRequest\b|new\s+Request\s*\(/);
  });

  it("helper never claims Moat Pass · claimable after L3", () => {
    expect(MOAT_CLAIMABLE).toBe(true);
    const honesty = describeMoatRequestHonesty();
    expect(honesty).toContain("≠ Tor Verified");
    expect(honesty).toContain("moatClaimable true");
    expect(honesty).not.toMatch(/Verified\s*Pass/i);
  });
});
