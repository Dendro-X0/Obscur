import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  describePtGuidePanelHonesty,
  PT_BUNDLE_CLAIMABLE,
  PT_GUIDE_STEPS,
} from "./tor/tor-pt-guide-honesty";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R6m2 PT guided install (Cut D1)", () => {
  it("design + frontend spec lock · D2 landed · claimable after L3", () => {
    const design = readText("specs/backend/r6m2-pt-guided-install-design-2026-11.md");
    const spec = readText("docs/frontend-spec-r6m2-pt-guided-install.md");
    expect(design).toContain("PT_GUIDE_STEPS");
    expect(design).toContain("D2");
    expect(design).toContain("Landed R6m3");
    expect(design).toContain("ptBundleClaimable");
    expect(design).not.toMatch(/PT install\s*\*\*Pass\*\*/);
    expect(spec).toContain("tor-pt-guide-panel");
    expect(spec).toMatch(/data-pt-bundle-claimable=(true|false)/);
  });

  it("panel opens PT guide without silent download or PWA features", () => {
    const panel = readText("apps/desktop-ui/src/tor/TorPreferencePanel.tsx");
    const helper = readText("apps/desktop-ui/src/tor/tor-pt-guide-honesty.ts");
    expect(panel).toContain('data-testid="tor-pt-guide-panel"');
    expect(panel).toContain("setPtGuideOpen(true)");
    expect(panel).toContain("PT_GUIDE_STEPS");
    expect(panel).not.toMatch(/from ["']@\/app\/features/);
    expect(helper).not.toMatch(/\bfetch\s*\(|XMLHttpRequest|new\s+Request\s*\(/);
    expect(helper).toContain("no silent download");
    expect(helper).toContain("PT_BUNDLE_CLAIMABLE = true");
  });

  it("claimable true after L3 · guide honesty refuses Pass", () => {
    expect(PT_BUNDLE_CLAIMABLE).toBe(true);
    expect(PT_GUIDE_STEPS[0]?.id).toBe("install-tb");
    const honesty = describePtGuidePanelHonesty();
    expect(honesty).toContain("≠ Tor Verified");
    expect(honesty).toContain("≠ PT install Pass");
  });
});
