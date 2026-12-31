import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  describeMoatGuideHonesty,
  MOAT_CLAIMABLE,
  MOAT_GUIDE_STEPS,
} from "./tor/tor-moat-honesty";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R6l2 Moat guided TB → Import (Cut B1)", () => {
  it("design + frontend spec lock · BridgeDB still PARKED", () => {
    const design = readText("specs/backend/r6l2-moat-guided-tb-import-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r6l2-moat-guided-tb-import.md");
    expect(design).toContain("MOAT_GUIDE_STEPS");
    expect(design).toContain("B2");
    expect(design).toContain("PARKED");
    expect(design).toContain("moatClaimable");
    expect(design).not.toMatch(/Moat Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("tor-moat-guide");
    expect(spec).toMatch(/data-moat-claimable=(true|false)/);
  });

  it("panel opens guide without BridgeDB fetch or PWA features", () => {
    const panel = readText("apps/desktop-ui/src/tor/TorPreferencePanel.tsx");
    const helper = readText("apps/desktop-ui/src/tor/tor-moat-honesty.ts");
    expect(panel).toContain('data-testid="tor-moat-guide"');
    expect(panel).toContain("setMoatGuideOpen(true)");
    expect(panel).toContain("MOAT_GUIDE_STEPS");
    expect(panel).toContain("onSetConfigMode(\"advanced\")");
    expect(panel).not.toMatch(/from ["']@\/app\/features/);
    expect(helper).not.toMatch(/\bXMLHttpRequest\b|new\s+Request\s*\(/);
    expect(helper).toMatch(/no BridgeDB|no in-app BridgeDB/i);
    expect(helper).toContain("MOAT_CLAIMABLE = true");
  });

  it("claimable true after L3 · guide honesty refuses Pass", () => {
    expect(MOAT_CLAIMABLE).toBe(true);
    expect(MOAT_GUIDE_STEPS[0]?.id).toBe("open-tb");
    const honesty = describeMoatGuideHonesty();
    expect(honesty).toContain("≠ Moat Pass");
    expect(honesty).toContain("≠ Tor Verified");
  });
});
