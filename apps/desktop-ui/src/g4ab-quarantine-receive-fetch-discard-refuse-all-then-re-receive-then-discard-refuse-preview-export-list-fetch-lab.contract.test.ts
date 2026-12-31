import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { runQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListFetchLabSoak } from "./quarantine/quarantine-receive-fetch-discard-refuse-all-then-re-receive-then-discard-refuse-preview-export-list-fetch-lab-prove";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("G4ab Quarantine receive→fetch→discard→refuse-all then re-receive then discard→refuse-preview+export+list+fetch lab contract", () => {
  it("design locks refuse-all then re-receive then discard refuse-preview+export+list+fetch lab CTA · Pass not claimed", () => {
    const design = readText("specs/backend/g4ab-quarantine-receive-fetch-discard-refuse-all-then-re-receive-then-discard-refuse-preview-export-list-fetch-lab-design-2026-11.md");
    const spec = readText("docs/frontend-spec-g4ab-quarantine-receive-fetch-discard-refuse-all-then-re-receive-then-discard-refuse-preview-export-list-fetch-lab.md");
    const recovery = readText("docs/program/product-acceleration-recovery-2026-11.md");
    expect(design).toContain("verify:g4ab");
    expect(design).toContain("refusedAll true");
    expect(design).toContain("cycled true");
    expect(design).toContain("labDidFetch true");
    expect(design).toContain("discarded true");
    expect(design).toContain("previewRefused true");
    expect(design).toContain("exportRefused true");
    expect(design).toContain("listRefused true");
    expect(design).toContain("fetchRefused true");
    expect(design).toContain("productionDhtPass false");
    expect(design).not.toMatch(/production DHT Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("quarantine-prove-receive-fetch-discard-refuse-all-then-re-receive-then-discard-refuse-preview-export-list-fetch-lab");
    expect(recovery).toContain("G4ab");
  });

  it("QuarantinePanel CTA + helper without PWA feature imports", () => {
    const panel = readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx");
    const helper = readText("apps/desktop-ui/src/quarantine/quarantine-receive-fetch-discard-refuse-all-then-re-receive-then-discard-refuse-preview-export-list-fetch-lab-prove.ts");
    expect(helper).toContain("proveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListFetchLab");
    expect(helper).toContain("productionDhtPass: false");
    expect(helper).toContain("refusedAll");
    expect(helper).toContain("fetchRefused");
    expect(panel).toContain("proveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListFetchLab");
    expect(panel).toContain('data-testid="quarantine-prove-receive-fetch-discard-refuse-all-then-re-receive-then-discard-refuse-preview-export-list-fetch-lab"');
    expect(panel).not.toMatch(/MainShell|@\/app\/features/);
  });

  it("lab soak never flips Pass flags · refusedAll · listRefused · fetchRefused", async () => {
    const result = await runQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportListFetchLabSoak();
    expect(result.ok).toBe(true);
    expect(result.refusedAll).toBe(true);
    expect(result.cycled).toBe(true);
    expect(result.labDidFetch).toBe(true);
    expect(result.discarded).toBe(true);
    expect(result.previewRefused).toBe(true);
    expect(result.exportRefused).toBe(true);
    expect(result.listRefused).toBe(true);
    expect(result.fetchRefused).toBe(true);
    expect(result.productionDhtPass).toBe(false);
    expect(result.allowSystemOpen).toBe(false);
  });
});
