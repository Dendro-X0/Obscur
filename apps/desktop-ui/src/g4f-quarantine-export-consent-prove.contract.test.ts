import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { runQuarantineExportConsentLabSoak } from "./quarantine/quarantine-export-consent-prove";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("G4f Quarantine export-consent prove contract", () => {
  it("design locks export-consent · Pass not claimed", () => {
    const design = readText("specs/backend/g4f-quarantine-export-consent-prove-design-2026-11.md");
    const spec = readText("docs/frontend-spec-g4f-quarantine-export-consent-prove.md");
    const recovery = readText("docs/program/product-acceleration-recovery-2026-11.md");
    expect(design).toContain("verify:g4f");
    expect(design).toContain("productionDhtPass false");
    expect(design).toContain("proveQuarantineExportConsent");
    expect(design).not.toMatch(/AV\s*\*\*Pass\*\*/);
    expect(spec).toContain("quarantine-prove-export-consent");
    expect(recovery).toContain("G4f");
  });

  it("QuarantinePanel CTA + helper without PWA feature imports", () => {
    const panel = readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx");
    const helper = readText("apps/desktop-ui/src/quarantine/quarantine-export-consent-prove.ts");
    expect(helper).toContain("proveQuarantineExportConsent");
    expect(helper).toContain("productionDhtPass: false");
    expect(panel).toContain("proveQuarantineExportConsent");
    expect(panel).toContain('data-testid="quarantine-prove-export-consent"');
    expect(panel).not.toMatch(/MainShell|@\/app\/features/);
  });

  it("lab soak never flips productionDhtPass", async () => {
    const result = await runQuarantineExportConsentLabSoak();
    expect(result.ok).toBe(true);
    expect(result.productionDhtPass).toBe(false);
    expect(result.allowSystemOpen).toBe(false);
  });
});
