import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { runQuarantineReceiveFetchLabSoak } from "./quarantine/quarantine-receive-fetch-lab-prove";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("G4j Quarantine receive→fetch lab prove contract", () => {
  it("design locks lab fetch · Pass not claimed", () => {
    const design = readText("specs/backend/g4j-quarantine-receive-fetch-lab-design-2026-11.md");
    const spec = readText("docs/frontend-spec-g4j-quarantine-receive-fetch-lab.md");
    const recovery = readText("docs/program/product-acceleration-recovery-2026-11.md");
    expect(design).toContain("verify:g4j");
    expect(design).toContain("labDidFetch true");
    expect(design).toContain("proveQuarantineReceiveFetchLab");
    expect(design).not.toMatch(/production DHT Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("quarantine-prove-receive-fetch-lab");
    expect(recovery).toContain("G4j");
  });

  it("QuarantinePanel CTA + helper without PWA feature imports", () => {
    const panel = readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx");
    const helper = readText("apps/desktop-ui/src/quarantine/quarantine-receive-fetch-lab-prove.ts");
    expect(helper).toContain("proveQuarantineReceiveFetchLab");
    expect(helper).toContain("labDidFetch: true");
    expect(helper).toContain("productionDhtPass: false");
    expect(panel).toContain("proveQuarantineReceiveFetchLab");
    expect(panel).toContain('data-testid="quarantine-prove-receive-fetch-lab"');
    expect(panel).not.toMatch(/MainShell|@\/app\/features/);
  });

  it("lab soak never flips Pass flags · labDidFetch", async () => {
    const result = await runQuarantineReceiveFetchLabSoak();
    expect(result.ok).toBe(true);
    expect(result.labDidFetch).toBe(true);
    expect(result.productionDhtPass).toBe(false);
    expect(result.liveWireReceiveClaimable).toBe(false);
  });
});
