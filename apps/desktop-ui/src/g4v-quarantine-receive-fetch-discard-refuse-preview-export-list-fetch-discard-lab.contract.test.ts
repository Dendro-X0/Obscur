import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { runQuarantineReceiveFetchDiscardRefusePreviewExportListFetchDiscardLabSoak } from "./quarantine/quarantine-receive-fetch-discard-refuse-preview-export-list-fetch-discard-lab-prove";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("G4v Quarantine receive→fetch→discard→refuse-preview+export+list+fetch+discard lab contract", () => {
  it("design locks refuse-preview+export+list+fetch+discard lab CTA · Pass not claimed", () => {
    const design = readText("specs/backend/g4v-quarantine-receive-fetch-discard-refuse-preview-export-list-fetch-discard-lab-design-2026-11.md");
    const spec = readText("docs/frontend-spec-g4v-quarantine-receive-fetch-discard-refuse-preview-export-list-fetch-discard-lab.md");
    const recovery = readText("docs/program/product-acceleration-recovery-2026-11.md");
    expect(design).toContain("verify:g4v");
    expect(design).toContain("labDidFetch true");
    expect(design).toContain("discarded true");
    expect(design).toContain("previewRefused true");
    expect(design).toContain("exportRefused true");
    expect(design).toContain("listRefused true");
    expect(design).toContain("fetchRefused true");
    expect(design).toContain("discardRefused true");
    expect(design).toContain("productionDhtPass false");
    expect(design).not.toMatch(/production DHT Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("quarantine-prove-receive-fetch-discard-refuse-preview-export-list-fetch-discard-lab");
    expect(recovery).toContain("G4v");
  });

  it("QuarantinePanel CTA + helper without PWA feature imports", () => {
    const panel = readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx");
    const helper = readText("apps/desktop-ui/src/quarantine/quarantine-receive-fetch-discard-refuse-preview-export-list-fetch-discard-lab-prove.ts");
    expect(helper).toContain("proveQuarantineReceiveFetchDiscardRefusePreviewExportListFetchDiscardLab");
    expect(helper).toContain("productionDhtPass: false");
    expect(helper).toContain("previewRefused");
    expect(helper).toContain("exportRefused");
    expect(helper).toContain("listRefused");
    expect(helper).toContain("fetchRefused");
    expect(helper).toContain("discardRefused");
    expect(panel).toContain("proveQuarantineReceiveFetchDiscardRefusePreviewExportListFetchDiscardLab");
    expect(panel).toContain('data-testid="quarantine-prove-receive-fetch-discard-refuse-preview-export-list-fetch-discard-lab"');
    expect(panel).not.toMatch(/MainShell|@\/app\/features/);
  });

  it("lab soak never flips Pass flags · preview+export+list+fetch+discard refused", async () => {
    const result = await runQuarantineReceiveFetchDiscardRefusePreviewExportListFetchDiscardLabSoak();
    expect(result.ok).toBe(true);
    expect(result.labDidFetch).toBe(true);
    expect(result.discarded).toBe(true);
    expect(result.previewRefused).toBe(true);
    expect(result.exportRefused).toBe(true);
    expect(result.listRefused).toBe(true);
    expect(result.fetchRefused).toBe(true);
    expect(result.discardRefused).toBe(true);
    expect(result.productionDhtPass).toBe(false);
    expect(result.allowSystemOpen).toBe(false);
  });
});
