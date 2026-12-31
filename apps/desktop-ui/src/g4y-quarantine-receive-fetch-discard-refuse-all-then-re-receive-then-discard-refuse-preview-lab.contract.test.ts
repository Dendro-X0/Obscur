import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { runQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewLabSoak } from "./quarantine/quarantine-receive-fetch-discard-refuse-all-then-re-receive-then-discard-refuse-preview-lab-prove";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("G4y Quarantine receive→fetch→discard→refuse-all then re-receive then discard→refuse-preview lab contract", () => {
  it("design locks refuse-all then re-receive then discard refuse-preview lab CTA · Pass not claimed", () => {
    const design = readText("specs/backend/g4y-quarantine-receive-fetch-discard-refuse-all-then-re-receive-then-discard-refuse-preview-lab-design-2026-11.md");
    const spec = readText("docs/frontend-spec-g4y-quarantine-receive-fetch-discard-refuse-all-then-re-receive-then-discard-refuse-preview-lab.md");
    const recovery = readText("docs/program/product-acceleration-recovery-2026-11.md");
    expect(design).toContain("verify:g4y");
    expect(design).toContain("refusedAll true");
    expect(design).toContain("cycled true");
    expect(design).toContain("labDidFetch true");
    expect(design).toContain("discarded true");
    expect(design).toContain("previewRefused true");
    expect(design).toContain("productionDhtPass false");
    expect(design).not.toMatch(/production DHT Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("quarantine-prove-receive-fetch-discard-refuse-all-then-re-receive-then-discard-refuse-preview-lab");
    expect(recovery).toContain("G4y");
  });

  it("QuarantinePanel CTA + helper without PWA feature imports", () => {
    const panel = readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx");
    const helper = readText("apps/desktop-ui/src/quarantine/quarantine-receive-fetch-discard-refuse-all-then-re-receive-then-discard-refuse-preview-lab-prove.ts");
    expect(helper).toContain("proveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewLab");
    expect(helper).toContain("productionDhtPass: false");
    expect(helper).toContain("refusedAll");
    expect(helper).toContain("cycled");
    expect(helper).toContain("discarded");
    expect(helper).toContain("previewRefused");
    expect(panel).toContain("proveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewLab");
    expect(panel).toContain('data-testid="quarantine-prove-receive-fetch-discard-refuse-all-then-re-receive-then-discard-refuse-preview-lab"');
    expect(panel).not.toMatch(/MainShell|@\/app\/features/);
  });

  it("lab soak never flips Pass flags · refusedAll · cycled · discarded · previewRefused", async () => {
    const result = await runQuarantineReceiveFetchDiscardRefuseAllThenReReceiveThenDiscardRefusePreviewLabSoak();
    expect(result.ok).toBe(true);
    expect(result.refusedAll).toBe(true);
    expect(result.cycled).toBe(true);
    expect(result.labDidFetch).toBe(true);
    expect(result.discarded).toBe(true);
    expect(result.previewRefused).toBe(true);
    expect(result.productionDhtPass).toBe(false);
    expect(result.allowSystemOpen).toBe(false);
  });
});
