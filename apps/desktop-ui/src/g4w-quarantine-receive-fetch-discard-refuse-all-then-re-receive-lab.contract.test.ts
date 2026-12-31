import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { runQuarantineReceiveFetchDiscardRefuseAllThenReReceiveLabSoak } from "./quarantine/quarantine-receive-fetch-discard-refuse-all-then-re-receive-lab-prove";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("G4w Quarantine receive→fetch→discard→refuse-all then re-receive lab contract", () => {
  it("design locks refuse-all then re-receive lab CTA · Pass not claimed", () => {
    const design = readText("specs/backend/g4w-quarantine-receive-fetch-discard-refuse-all-then-re-receive-lab-design-2026-11.md");
    const spec = readText("docs/frontend-spec-g4w-quarantine-receive-fetch-discard-refuse-all-then-re-receive-lab.md");
    const recovery = readText("docs/program/product-acceleration-recovery-2026-11.md");
    expect(design).toContain("verify:g4w");
    expect(design).toContain("refusedAll true");
    expect(design).toContain("cycled true");
    expect(design).toContain("labDidFetch true");
    expect(design).toContain("productionDhtPass false");
    expect(design).not.toMatch(/production DHT Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("quarantine-prove-receive-fetch-discard-refuse-all-then-re-receive-lab");
    expect(recovery).toContain("G4w");
  });

  it("QuarantinePanel CTA + helper without PWA feature imports", () => {
    const panel = readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx");
    const helper = readText("apps/desktop-ui/src/quarantine/quarantine-receive-fetch-discard-refuse-all-then-re-receive-lab-prove.ts");
    expect(helper).toContain("proveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveLab");
    expect(helper).toContain("productionDhtPass: false");
    expect(helper).toContain("refusedAll");
    expect(helper).toContain("cycled");
    expect(panel).toContain("proveQuarantineReceiveFetchDiscardRefuseAllThenReReceiveLab");
    expect(panel).toContain('data-testid="quarantine-prove-receive-fetch-discard-refuse-all-then-re-receive-lab"');
    expect(panel).not.toMatch(/MainShell|@\/app\/features/);
  });

  it("lab soak never flips Pass flags · refusedAll · cycled", async () => {
    const result = await runQuarantineReceiveFetchDiscardRefuseAllThenReReceiveLabSoak();
    expect(result.ok).toBe(true);
    expect(result.refusedAll).toBe(true);
    expect(result.cycled).toBe(true);
    expect(result.labDidFetch).toBe(true);
    expect(result.productionDhtPass).toBe(false);
    expect(result.allowSystemOpen).toBe(false);
  });
});
