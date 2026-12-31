import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { runQuarantineReceiveFetchDiscardRefuseDiscardLabSoak } from "./quarantine/quarantine-receive-fetch-discard-refuse-discard-lab-prove";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("G4q Quarantine receive→fetch→discard→refuse-discard lab contract", () => {
  it("design locks refuse-discard lab CTA · Pass not claimed", () => {
    const design = readText("specs/backend/g4q-quarantine-receive-fetch-discard-refuse-discard-lab-design-2026-11.md");
    const spec = readText("docs/frontend-spec-g4q-quarantine-receive-fetch-discard-refuse-discard-lab.md");
    const recovery = readText("docs/program/product-acceleration-recovery-2026-11.md");
    expect(design).toContain("verify:g4q");
    expect(design).toContain("labDidFetch true");
    expect(design).toContain("discarded true");
    expect(design).toContain("discardRefused true");
    expect(design).toContain("productionDhtPass false");
    expect(design).not.toMatch(/production DHT Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("quarantine-prove-receive-fetch-discard-refuse-discard-lab");
    expect(recovery).toContain("G4q");
  });

  it("QuarantinePanel CTA + helper without PWA feature imports", () => {
    const panel = readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx");
    const helper = readText("apps/desktop-ui/src/quarantine/quarantine-receive-fetch-discard-refuse-discard-lab-prove.ts");
    expect(helper).toContain("proveQuarantineReceiveFetchDiscardRefuseDiscardLab");
    expect(helper).toContain("productionDhtPass: false");
    expect(helper).toContain("discardRefused");
    expect(panel).toContain("proveQuarantineReceiveFetchDiscardRefuseDiscardLab");
    expect(panel).toContain('data-testid="quarantine-prove-receive-fetch-discard-refuse-discard-lab"');
    expect(panel).not.toMatch(/MainShell|@\/app\/features/);
  });

  it("lab soak never flips Pass flags · discardRefused", async () => {
    const result = await runQuarantineReceiveFetchDiscardRefuseDiscardLabSoak();
    expect(result.ok).toBe(true);
    expect(result.labDidFetch).toBe(true);
    expect(result.discarded).toBe(true);
    expect(result.discardRefused).toBe(true);
    expect(result.productionDhtPass).toBe(false);
    expect(result.allowSystemOpen).toBe(false);
  });
});
