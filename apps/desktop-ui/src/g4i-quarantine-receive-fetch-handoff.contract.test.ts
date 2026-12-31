import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { runQuarantineReceiveFetchHandoffLabSoak } from "./quarantine/quarantine-receive-fetch-handoff-prove";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("G4i Quarantine receive→fetch-hash handoff prove contract", () => {
  it("design locks handoff · Pass not claimed · didNotFetch", () => {
    const design = readText("specs/backend/g4i-quarantine-receive-fetch-handoff-design-2026-11.md");
    const spec = readText("docs/frontend-spec-g4i-quarantine-receive-fetch-handoff.md");
    const recovery = readText("docs/program/product-acceleration-recovery-2026-11.md");
    expect(design).toContain("verify:g4i");
    expect(design).toContain("didNotFetch true");
    expect(design).toContain("proveQuarantineReceiveFetchHandoff");
    expect(design).not.toMatch(/production DHT Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("quarantine-prove-receive-fetch-handoff");
    expect(recovery).toContain("G4i");
  });

  it("QuarantinePanel CTA + helper without PWA feature imports", () => {
    const panel = readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx");
    const helper = readText("apps/desktop-ui/src/quarantine/quarantine-receive-fetch-handoff-prove.ts");
    expect(helper).toContain("proveQuarantineReceiveFetchHandoff");
    expect(helper).toContain("didNotFetch: true");
    expect(panel).toContain("proveQuarantineReceiveFetchHandoff");
    expect(panel).toContain('data-testid="quarantine-prove-receive-fetch-handoff"');
    expect(panel).not.toMatch(/MainShell|@\/app\/features/);
  });

  it("lab soak never flips Pass flags · did not fetch", async () => {
    const result = await runQuarantineReceiveFetchHandoffLabSoak();
    expect(result.ok).toBe(true);
    expect(result.productionDhtPass).toBe(false);
    expect(result.liveWireReceiveClaimable).toBe(false);
    expect(result.didNotFetch).toBe(true);
  });
});
