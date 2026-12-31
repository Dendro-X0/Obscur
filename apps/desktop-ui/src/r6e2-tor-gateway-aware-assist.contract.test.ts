import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { evaluateGatewayAwareAssist } from "./tor/tor-gateway-aware-assist";
import { advanceTorConnectionAssist } from "./tor/tor-connection-assist";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R6e2 Tor gateway-aware assist", () => {
  it("design + frontend spec lock honesty · no Tor Verified / Ready invent", () => {
    const design = readText("specs/backend/r6e2-tor-gateway-aware-assist-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r6e2-tor-gateway-aware-assist.md");
    const charter = readText("specs/backend/tor-auto-bridge-failover-charter-2026-11.md");
    expect(design).toContain("evaluateGatewayAwareAssist");
    expect(design).toContain("≠ Tor Verified");
    expect(design).toContain("once per apply");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(spec).toContain("tor-bridges-auto-assist");
    expect(charter).toContain("E2");
  });

  it("panel wires auto-assist watch without PWA feature imports", () => {
    const panel = readText("apps/desktop-ui/src/tor/TorPreferencePanel.tsx");
    expect(panel).toContain('data-testid="tor-bridges-auto-assist"');
    expect(panel).toContain("evaluateGatewayAwareAssist");
    expect(panel).toContain("armGatewayAwareAssistWatch");
    expect(panel).toContain("data-watching");
    expect(panel).not.toMatch(/from ["']@\/app\/features/);
  });

  it("auto decision + R6k advance never claim Verified/Ready Pass", () => {
    const decision = evaluateGatewayAwareAssist({
      preference: "on",
      phase: "error",
      watch: {
        applyId: "a1",
        armedAtMs: 0,
        assistStep: "obfs4",
        advancedForApplyId: null,
      },
      nowMs: 1_000,
      errorMs: 100,
    });
    expect(decision.action).toBe("advance");
    expect(decision.honesty).toContain("≠ Tor Verified");
    expect(decision.honesty).toContain("≠ Ready");

    for (const step of ["idle", "obfs4", "snowflake", "prompt_import"] as const) {
      const result = advanceTorConnectionAssist(step);
      expect(result.honesty).toContain("≠ Tor Verified");
      expect(result.honesty.toLowerCase()).not.toContain("bootstrap ready");
    }
  });
});
