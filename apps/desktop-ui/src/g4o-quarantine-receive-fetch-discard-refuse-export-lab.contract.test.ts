import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { runQuarantineReceiveFetchDiscardRefuseExportLabSoak } from "./quarantine/quarantine-receive-fetch-discard-refuse-export-lab-prove";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("G4o Quarantine receive→fetch→discard→refuse-export lab contract", () => {
  it("design locks refuse-export lab CTA · Pass not claimed", () => {
    const design = readText("specs/backend/g4o-quarantine-receive-fetch-discard-refuse-export-lab-design-2026-11.md");
    const spec = readText("docs/frontend-spec-g4o-quarantine-receive-fetch-discard-refuse-export-lab.md");
    const recovery = readText("docs/program/product-acceleration-recovery-2026-11.md");
    expect(design).toContain("verify:g4o");
    expect(design).toContain("labDidFetch true");
    expect(design).toContain("discarded true");
    expect(design).toContain("exportRefused true");
    expect(design).toContain("productionDhtPass false");
    expect(design).not.toMatch(/production DHT Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("quarantine-prove-receive-fetch-discard-refuse-export-lab");
    expect(recovery).toContain("G4o");
  });

  it("QuarantinePanel CTA + helper without PWA feature imports", () => {
    const panel = readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx");
    const helper = readText("apps/desktop-ui/src/quarantine/quarantine-receive-fetch-discard-refuse-export-lab-prove.ts");
    expect(helper).toContain("proveQuarantineReceiveFetchDiscardRefuseExportLab");
    expect(helper).toContain("productionDhtPass: false");
    expect(helper).toContain("exportRefused");
    expect(panel).toContain("proveQuarantineReceiveFetchDiscardRefuseExportLab");
    expect(panel).toContain('data-testid="quarantine-prove-receive-fetch-discard-refuse-export-lab"');
    expect(panel).not.toMatch(/MainShell|@\/app\/features/);
  });

  it("lab soak never flips Pass flags · exportRefused", async () => {
    const result = await runQuarantineReceiveFetchDiscardRefuseExportLabSoak();
    expect(result.ok).toBe(true);
    expect(result.labDidFetch).toBe(true);
    expect(result.discarded).toBe(true);
    expect(result.exportRefused).toBe(true);
    expect(result.productionDhtPass).toBe(false);
    expect(result.allowSystemOpen).toBe(false);
  });
});
