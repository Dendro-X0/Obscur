import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { runQuarantineReceiveFetchDiscardRefuseFetchLabSoak } from "./quarantine/quarantine-receive-fetch-discard-refuse-fetch-lab-prove";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("G4p Quarantine receive→fetch→discard→refuse-fetch lab contract", () => {
  it("design locks refuse-fetch lab CTA · Pass not claimed", () => {
    const design = readText("specs/backend/g4p-quarantine-receive-fetch-discard-refuse-fetch-lab-design-2026-11.md");
    const spec = readText("docs/frontend-spec-g4p-quarantine-receive-fetch-discard-refuse-fetch-lab.md");
    const recovery = readText("docs/program/product-acceleration-recovery-2026-11.md");
    expect(design).toContain("verify:g4p");
    expect(design).toContain("labDidFetch true");
    expect(design).toContain("discarded true");
    expect(design).toContain("fetchRefused true");
    expect(design).toContain("productionDhtPass false");
    expect(design).not.toMatch(/production DHT Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("quarantine-prove-receive-fetch-discard-refuse-fetch-lab");
    expect(recovery).toContain("G4p");
  });

  it("QuarantinePanel CTA + helper without PWA feature imports", () => {
    const panel = readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx");
    const helper = readText("apps/desktop-ui/src/quarantine/quarantine-receive-fetch-discard-refuse-fetch-lab-prove.ts");
    expect(helper).toContain("proveQuarantineReceiveFetchDiscardRefuseFetchLab");
    expect(helper).toContain("productionDhtPass: false");
    expect(helper).toContain("fetchRefused");
    expect(panel).toContain("proveQuarantineReceiveFetchDiscardRefuseFetchLab");
    expect(panel).toContain('data-testid="quarantine-prove-receive-fetch-discard-refuse-fetch-lab"');
    expect(panel).not.toMatch(/MainShell|@\/app\/features/);
  });

  it("lab soak never flips Pass flags · fetchRefused", async () => {
    const result = await runQuarantineReceiveFetchDiscardRefuseFetchLabSoak();
    expect(result.ok).toBe(true);
    expect(result.labDidFetch).toBe(true);
    expect(result.discarded).toBe(true);
    expect(result.fetchRefused).toBe(true);
    expect(result.productionDhtPass).toBe(false);
    expect(result.allowSystemOpen).toBe(false);
  });
});
