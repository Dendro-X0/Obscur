import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { runFilesOfferByHashLabSoak } from "./private-trust/remaster-cas-offer-by-hash";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("G4e Files Offer-by-hash contract", () => {
  it("design locks Offer-by-hash · productionDhtPass false", () => {
    const design = readText("specs/backend/g4e-files-offer-by-hash-design-2026-11.md");
    const spec = readText("docs/frontend-spec-g4e-files-offer-by-hash.md");
    const recovery = readText("docs/program/product-acceleration-recovery-2026-11.md");
    expect(design).toContain("verify:g4e");
    expect(design).toContain("productionDhtPass false");
    expect(design).toContain("resolveRemasterCasOfferHash");
    expect(design).not.toMatch(/productionDhtPass\s*\*\*Pass\*\*/);
    expect(spec).toContain("quarantine-offer-cas-hash");
    expect(recovery).toContain("G4e");
  });

  it("QuarantinePanel CTA + helper without PWA feature imports", () => {
    const panel = readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx");
    const helper = readText("apps/desktop-ui/src/private-trust/remaster-cas-offer-by-hash.ts");
    expect(helper).toContain("resolveRemasterCasOfferHash");
    expect(helper).toContain("productionDhtPass: false");
    expect(helper).toContain("runFilesOfferByHashLabSoak");
    expect(panel).toContain("resolveRemasterCasOfferHash");
    expect(panel).toContain('data-testid="quarantine-offer-cas-hash"');
    expect(panel).toContain("Copy hash for Fetch");
    expect(panel).not.toMatch(/MainShell|@\/app\/features/);
  });

  it("lab soak never flips productionDhtPass", async () => {
    const result = await runFilesOfferByHashLabSoak();
    expect(result.ok).toBe(true);
    expect(result.productionDhtPass).toBe(false);
    expect(result.dhtUnsupportedThisRelease).toBe(true);
  });
});
