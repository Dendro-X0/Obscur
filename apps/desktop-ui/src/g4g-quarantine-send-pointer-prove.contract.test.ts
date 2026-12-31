import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { runQuarantineSendPointerLabSoak } from "./quarantine/quarantine-send-pointer-prove";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("G4g Quarantine send-pointer prove contract", () => {
  it("design locks send-pointer · Pass not claimed", () => {
    const design = readText("specs/backend/g4g-quarantine-send-pointer-prove-design-2026-11.md");
    const spec = readText("docs/frontend-spec-g4g-quarantine-send-pointer-prove.md");
    const recovery = readText("docs/program/product-acceleration-recovery-2026-11.md");
    expect(design).toContain("verify:g4g");
    expect(design).toContain("liveWireSelfSendClaimable false");
    expect(design).toContain("proveQuarantineSendPointer");
    expect(design).not.toMatch(/wire self-send Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("quarantine-prove-send-pointer");
    expect(recovery).toContain("G4g");
  });

  it("QuarantinePanel CTA + helper without PWA feature imports", () => {
    const panel = readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx");
    const helper = readText("apps/desktop-ui/src/quarantine/quarantine-send-pointer-prove.ts");
    expect(helper).toContain("proveQuarantineSendPointer");
    expect(helper).toContain("liveWireSelfSendClaimable: false");
    expect(panel).toContain("proveQuarantineSendPointer");
    expect(panel).toContain('data-testid="quarantine-prove-send-pointer"');
    expect(panel).not.toMatch(/MainShell|@\/app\/features/);
  });

  it("lab soak never flips Pass flags", async () => {
    const result = await runQuarantineSendPointerLabSoak();
    expect(result.ok).toBe(true);
    expect(result.productionDhtPass).toBe(false);
    expect(result.liveWireSelfSendClaimable).toBe(false);
  });
});
