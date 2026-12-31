import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { runQuarantineReceiveFetchDiscardRefusePreviewExportLabSoak } from "./quarantine/quarantine-receive-fetch-discard-refuse-preview-export-lab-prove";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("G4s Quarantine receive→fetch→discard→refuse-preview+export lab contract", () => {
  it("design locks refuse-preview+export lab CTA · Pass not claimed", () => {
    const design = readText("specs/backend/g4s-quarantine-receive-fetch-discard-refuse-preview-export-lab-design-2026-11.md");
    const spec = readText("docs/frontend-spec-g4s-quarantine-receive-fetch-discard-refuse-preview-export-lab.md");
    const recovery = readText("docs/program/product-acceleration-recovery-2026-11.md");
    expect(design).toContain("verify:g4s");
    expect(design).toContain("labDidFetch true");
    expect(design).toContain("discarded true");
    expect(design).toContain("previewRefused true");
    expect(design).toContain("exportRefused true");
    expect(design).toContain("productionDhtPass false");
    expect(design).not.toMatch(/production DHT Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("quarantine-prove-receive-fetch-discard-refuse-preview-export-lab");
    expect(recovery).toContain("G4s");
  });

  it("QuarantinePanel CTA + helper without PWA feature imports", () => {
    const panel = readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx");
    const helper = readText("apps/desktop-ui/src/quarantine/quarantine-receive-fetch-discard-refuse-preview-export-lab-prove.ts");
    expect(helper).toContain("proveQuarantineReceiveFetchDiscardRefusePreviewExportLab");
    expect(helper).toContain("productionDhtPass: false");
    expect(helper).toContain("previewRefused");
    expect(helper).toContain("exportRefused");
    expect(panel).toContain("proveQuarantineReceiveFetchDiscardRefusePreviewExportLab");
    expect(panel).toContain('data-testid="quarantine-prove-receive-fetch-discard-refuse-preview-export-lab"');
    expect(panel).not.toMatch(/MainShell|@\/app\/features/);
  });

  it("lab soak never flips Pass flags · preview+export refused", async () => {
    const result = await runQuarantineReceiveFetchDiscardRefusePreviewExportLabSoak();
    expect(result.ok).toBe(true);
    expect(result.labDidFetch).toBe(true);
    expect(result.discarded).toBe(true);
    expect(result.previewRefused).toBe(true);
    expect(result.exportRefused).toBe(true);
    expect(result.productionDhtPass).toBe(false);
    expect(result.allowSystemOpen).toBe(false);
  });
});
