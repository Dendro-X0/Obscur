import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  describePluggableTransportGuideHonesty,
  PT_BUNDLE_CLAIMABLE,
} from "./tor/tor-pt-guide-honesty";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R6m PT guided install honesty stub (Cut D)", () => {
  it("design + frontend spec lock honesty · bundle PARKED", () => {
    const design = readText(
      "specs/backend/r6m-pt-bundle-guided-install-feasibility-design-2026-11.md",
    );
    const spec = readText("docs/frontend-spec-r6m-pt-guide-honesty.md");
    expect(design).toContain("describePluggableTransportGuideHonesty");
    expect(design).toContain("PARK");
    expect(design).toContain("ptBundleClaimable");
    expect(design).toMatch(/bundle.*PARK|PARKED|≠ bundled/i);
    expect(spec).toContain("tor-pt-guide");
    expect(spec).toContain("≠ Tor Verified");
  });

  it("panel exposes PT guide honesty without PWA features or silent download", () => {
    const panel = readText("apps/desktop-ui/src/tor/TorPreferencePanel.tsx");
    const helper = readText("apps/desktop-ui/src/tor/tor-pt-guide-honesty.ts");
    expect(panel).toContain('data-testid="tor-pt-guide"');
    expect(panel).toContain("describePluggableTransportGuideHonesty");
    expect(panel).toContain("onPtGuideHonesty");
    expect(panel).not.toMatch(/from ["']@\/app\/features/);
    expect(helper).toContain("PT_BUNDLE_CLAIMABLE");
    expect(helper).toContain("no silent download");
    expect(helper).not.toMatch(/\bfetch\s*\(|XMLHttpRequest|https?:\/\//);
  });

  it("helper never claims PT install Pass · claimable after L3", () => {
    expect(PT_BUNDLE_CLAIMABLE).toBe(true);
    const honesty = describePluggableTransportGuideHonesty();
    expect(honesty).toContain("≠ Tor Verified");
    expect(honesty).toContain("ptBundleClaimable true");
    expect(honesty).not.toMatch(/Verified\s*Pass/i);
  });
});
