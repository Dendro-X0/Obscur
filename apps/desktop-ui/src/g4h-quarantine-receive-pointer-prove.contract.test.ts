import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { runQuarantineReceivePointerLabSoak } from "./quarantine/quarantine-receive-pointer-prove";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("G4h Quarantine receive-pointer prove contract", () => {
  it("design locks receive-pointer · Pass not claimed", () => {
    const design = readText("specs/backend/g4h-quarantine-receive-pointer-prove-design-2026-11.md");
    const spec = readText("docs/frontend-spec-g4h-quarantine-receive-pointer-prove.md");
    const recovery = readText("docs/program/product-acceleration-recovery-2026-11.md");
    expect(design).toContain("verify:g4h");
    expect(design).toContain("liveWireReceiveClaimable false");
    expect(design).toContain("proveQuarantineReceivePointer");
    expect(design).not.toMatch(/wire receive Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("quarantine-prove-receive-pointer");
    expect(spec).toContain("quarantine-receive-pointer-wire");
    expect(recovery).toContain("G4h");
  });

  it("QuarantinePanel CTA + helper without PWA feature imports", () => {
    const panel = readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx");
    const helper = readText("apps/desktop-ui/src/quarantine/quarantine-receive-pointer-prove.ts");
    expect(helper).toContain("proveQuarantineReceivePointer");
    expect(helper).toContain("liveWireReceiveClaimable: false");
    expect(panel).toContain("proveQuarantineReceivePointer");
    expect(panel).toContain('data-testid="quarantine-prove-receive-pointer"');
    expect(panel).toContain('data-testid="quarantine-receive-pointer-wire"');
    expect(panel).not.toMatch(/MainShell|@\/app\/features/);
  });

  it("lab soak never flips Pass flags", async () => {
    const result = await runQuarantineReceivePointerLabSoak();
    expect(result.ok).toBe(true);
    expect(result.productionDhtPass).toBe(false);
    expect(result.liveWireReceiveClaimable).toBe(false);
    expect(result.allowSystemOpen).toBe(false);
  });
});
