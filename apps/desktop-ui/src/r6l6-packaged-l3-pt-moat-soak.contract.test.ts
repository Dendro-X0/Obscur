import { existsSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { MOAT_CLAIMABLE } from "./tor/tor-moat-honesty";
import { PT_BUNDLE_CLAIMABLE } from "./tor/tor-pt-guide-honesty";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("R6l6 packaged/vite L3 PT + Moat soak unlock", () => {
  it("design + soak evidence Pass · claimable unlocked · non-claims held", () => {
    const design = readText("specs/backend/r6l6-packaged-l3-pt-moat-soak-design-2026-11.md");
    const soak = readText("docs/handoffs/hub-pt-moat-l3-soak-latest.md");
    expect(design).toContain("hub-pt-moat-l3-soak");
    expect(design).toContain("PT_BUNDLE_CLAIMABLE");
    expect(design).toContain("MOAT_CLAIMABLE");
    expect(design).toContain("≠ Tor Verified");
    expect(soak).toContain("Verdict: **Pass**");
    expect(soak).toContain("Tor Verified invent");
    expect(soak).toContain("Moat Pass invent");
    expect(soak).toContain("PT install Pass invent");
  });

  it("claimable flags true after L3 · still refuse Pass invents", () => {
    expect(PT_BUNDLE_CLAIMABLE).toBe(true);
    expect(MOAT_CLAIMABLE).toBe(true);
    const pt = readText("apps/desktop-ui/src/tor/tor-pt-guide-honesty.ts");
    const moat = readText("apps/desktop-ui/src/tor/tor-moat-honesty.ts");
    expect(pt).toContain("≠ PT install Pass");
    expect(pt).toContain("≠ Tor Verified");
    expect(moat).toContain("≠ Moat Pass");
    expect(moat).toContain("≠ Tor Verified");
  });

  it("gateway CORS enables remaster Moat · lyrebird ship file present", () => {
    const http = readText("apps/tor-gateway/src/http.rs");
    expect(http).toContain("Access-Control-Allow-Origin");
    expect(http).toContain("OPTIONS");
    expect(http).toContain("\"/v1/moat/http\"");
    const ptDir = join(REPO_ROOT, "apps/desktop/src-tauri/PluggableTransports");
    const candidates = ["lyrebird.exe", "lyrebird"].map((n) => join(ptDir, n));
    const hit = candidates.find((p) => existsSync(p));
    expect(hit).toBeTruthy();
    if (hit) {
      expect(statSync(hit).size).toBeGreaterThan(0);
    }
  });
});
