import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { createLabTorPorts } from "./tor/lab-tor-ports";
import { applySnowflakePreset } from "./tor/tor-bridges";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R6f Snowflake one-click bridges", () => {
  it("design + frontend spec lock honesty · no Tor Verified invent", () => {
    const design = readText("specs/backend/r6f-snowflake-one-click-bridges-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r6f-snowflake-one-click-bridges.md");
    expect(design).toContain("applySnowflakePreset");
    expect(design).toContain("Tor Verified");
    expect(design).toMatch(/not\*\* claimed|≠ Tor Verified|Verified \*\*not\*\*/i);
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(spec).toContain("tor-bridges-snowflake");
    expect(spec).toContain("≠ Tor Verified");
  });

  it("panel exposes Use Snowflake without PWA feature imports", () => {
    const panel = readText("apps/desktop-ui/src/tor/TorPreferencePanel.tsx");
    const bridges = readText("apps/desktop-ui/src/tor/tor-bridges.ts");
    expect(panel).toContain('data-testid="tor-bridges-snowflake"');
    expect(panel).toContain("applySnowflakePreset");
    expect(panel).toContain('data-testid="tor-bridges-save"');
    expect(panel).not.toMatch(/from ["']@\/app\/features/);
    expect(bridges).toContain("TOR_BROWSER_SNOWFLAKE_BRIDGE_LINES");
    expect(bridges).toContain("applySnowflakePreset");
  });

  it("lab ports apply Snowflake preset without claiming Verified", () => {
    const ports = createLabTorPorts({ profileId: `r6f-${Date.now()}` });
    const next = ports.setBridges(applySnowflakePreset());
    expect(next.useBridges).toBe(true);
    expect(next.source).toBe("snowflake");
    expect(next.lines.length).toBeGreaterThanOrEqual(1);
    expect(ports.getBridges().source).toBe("snowflake");
    expect(ports.getStatus().honesty.torVerifiedClaimed).toBe(false);
  });
});
