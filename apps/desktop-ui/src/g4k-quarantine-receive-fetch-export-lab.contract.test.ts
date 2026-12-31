import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { runQuarantineReceiveFetchExportLabSoak } from "./quarantine/quarantine-receive-fetch-export-lab-prove";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("G4k Quarantine receive→fetch→export lab prove contract", () => {
  it("design locks fetch→export · Pass not claimed", () => {
    const design = readText("specs/backend/g4k-quarantine-receive-fetch-export-lab-design-2026-11.md");
    const spec = readText("docs/frontend-spec-g4k-quarantine-receive-fetch-export-lab.md");
    const recovery = readText("docs/program/product-acceleration-recovery-2026-11.md");
    expect(design).toContain("verify:g4k");
    expect(design).toContain("labDidFetch true");
    expect(design).toContain("exportedWithConsent true");
    expect(design).toContain("proveQuarantineReceiveFetchExportLab");
    expect(design).not.toMatch(/production DHT Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("quarantine-prove-receive-fetch-export-lab");
    expect(recovery).toContain("G4k");
  });

  it("QuarantinePanel CTA + helper without PWA feature imports", () => {
    const panel = readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx");
    const helper = readText("apps/desktop-ui/src/quarantine/quarantine-receive-fetch-export-lab-prove.ts");
    expect(helper).toContain("proveQuarantineReceiveFetchExportLab");
    expect(helper).toContain("labDidFetch: true");
    expect(helper).toContain("exportedWithConsent: true");
    expect(helper).toContain("productionDhtPass: false");
    expect(panel).toContain("proveQuarantineReceiveFetchExportLab");
    expect(panel).toContain('data-testid="quarantine-prove-receive-fetch-export-lab"');
    expect(panel).not.toMatch(/MainShell|@\/app\/features/);
  });

  it("lab soak never flips Pass flags · fetch+export", async () => {
    const result = await runQuarantineReceiveFetchExportLabSoak();
    expect(result.ok).toBe(true);
    expect(result.labDidFetch).toBe(true);
    expect(result.exportedWithConsent).toBe(true);
    expect(result.productionDhtPass).toBe(false);
    expect(result.allowSystemOpen).toBe(false);
  });
});
