import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { describeTorAutomaticBridgesHonesty } from "./tor/tor-automatic-bridges";
import { evaluateGatewayAwareAssist } from "./tor/tor-gateway-aware-assist";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R6e3 Tor automatic bridges toggle", () => {
  it("design + frontend spec lock honesty · no Tor Verified invent", () => {
    const design = readText("specs/backend/r6e3-tor-automatic-bridges-toggle-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r6e3-tor-automatic-bridges-toggle.md");
    const charter = readText("specs/backend/tor-auto-bridge-failover-charter-2026-11.md");
    expect(design).toContain("torAutomaticBridges");
    expect(design).toContain("Use automatic bridges");
    expect(design).toContain("≠ Tor Verified");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(spec).toContain("tor-automatic-bridges");
    expect(charter).toContain("E3");
  });

  it("panel exposes Basic toggle without PWA feature imports", () => {
    const panel = readText("apps/desktop-ui/src/tor/TorPreferencePanel.tsx");
    expect(panel).toContain('testId="tor-automatic-bridges"');
    expect(panel).toContain("onToggleAutomaticBridges");
    expect(panel).toContain("writeTorAutomaticBridges");
    expect(panel).toContain("automaticBridgesEnabled");
    expect(panel).not.toMatch(/from ["']@\/app\/features/);
  });

  it("toggle honesty + E2 gate never claim Verified Pass", () => {
    expect(describeTorAutomaticBridgesHonesty(true)).toContain("≠ Tor Verified");
    expect(describeTorAutomaticBridgesHonesty(true)).not.toMatch(/Verified\s*Pass/i);
    const cleared = evaluateGatewayAwareAssist({
      preference: "on",
      phase: "error",
      watch: {
        applyId: "a1",
        armedAtMs: 0,
        assistStep: "obfs4",
        advancedForApplyId: null,
      },
      nowMs: 1_000,
      automaticBridgesEnabled: false,
      errorMs: 0,
    });
    expect(cleared.action).toBe("clear");
    expect(cleared.honesty).toContain("≠ Tor Verified");
  });
});
