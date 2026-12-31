import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { runQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportLabSoak } from "./quarantine/quarantine-receive-fetch-discard-refuse-all-then-re-receive-then-discard-refuse-preview-export-lab-prove";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("G4z Quarantine receive→fetch→discard→refuse-all then re-receive then discard→refuse-preview+export lab contract", () => {
  it("design locks refuse-all then re-receive then discard refuse-preview+export lab CTA · Pass not claimed", () => {
    const design = readText("specs/backend/g4z-quarantine-receive-fetch-discard-refuse-all-then-re-receive-then-discard-refuse-preview-export-lab-design-2026-11.md");
    const spec = readText("docs/frontend-spec-g4z-quarantine-receive-fetch-discard-refuse-all-then-re-receive-then-discard-refuse-preview-export-lab.md");
    const recovery = readText("docs/program/product-acceleration-recovery-2026-11.md");
    expect(design).toContain("verify:g4z");
    expect(design).toContain("refusedAll true");
    expect(design).toContain("cycled true");
    expect(design).toContain("labDidFetch true");
    expect(design).toContain("discarded true");
    expect(design).toContain("previewRefused true");
    expect(design).toContain("exportRefused true");
    expect(design).toContain("productionDhtPass false");
    expect(design).not.toMatch(/production DHT Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("quarantine-prove-receive-fetch-discard-refuse-all-then-re-receive-then-discard-refuse-preview-export-lab");
    expect(recovery).toContain("G4z");
  });

  it("QuarantinePanel CTA + helper without PWA feature imports", () => {
    const panel = readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx");
    const helper = readText("apps/desktop-ui/src/quarantine/quarantine-receive-fetch-discard-refuse-all-then-re-receive-then-discard-refuse-preview-export-lab-prove.ts");
    expect(helper).toContain("proveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportLab");
    expect(helper).toContain("productionDhtPass: false");
    expect(helper).toContain("refusedAll");
    expect(helper).toContain("exportRefused");
    expect(panel).toContain("proveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportLab");
    expect(panel).toContain('data-testid="quarantine-prove-receive-fetch-discard-refuse-all-then-re-receive-then-discard-refuse-preview-export-lab"');
    expect(panel).not.toMatch(/MainShell|@\/app\/features/);
  });

  it("lab soak never flips Pass flags · refusedAll · previewRefused · exportRefused", async () => {
    const result = await runQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewExportLabSoak();
    expect(result.ok).toBe(true);
    expect(result.refusedAll).toBe(true);
    expect(result.cycled).toBe(true);
    expect(result.labDidFetch).toBe(true);
    expect(result.discarded).toBe(true);
    expect(result.previewRefused).toBe(true);
    expect(result.exportRefused).toBe(true);
    expect(result.productionDhtPass).toBe(false);
    expect(result.allowSystemOpen).toBe(false);
  });
});
