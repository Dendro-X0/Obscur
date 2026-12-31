import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { runQuarantineReceiveFetchPreviewLabSoak } from "./quarantine/quarantine-receive-fetch-preview-lab-prove";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("G4l Quarantine receive→fetch→preview lab prove contract", () => {
  it("design locks fetch→preview · Pass not claimed", () => {
    const design = readText("specs/backend/g4l-quarantine-receive-fetch-preview-lab-design-2026-11.md");
    const spec = readText("docs/frontend-spec-g4l-quarantine-receive-fetch-preview-lab.md");
    const recovery = readText("docs/program/product-acceleration-recovery-2026-11.md");
    expect(design).toContain("verify:g4l");
    expect(design).toContain("labDidFetch true");
    expect(design).toContain("previewOk true");
    expect(design).toContain("proveQuarantineReceiveFetchPreviewLab");
    expect(design).not.toMatch(/production DHT Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("quarantine-prove-receive-fetch-preview-lab");
    expect(recovery).toContain("G4l");
  });

  it("QuarantinePanel CTA + helper without PWA feature imports", () => {
    const panel = readText("apps/desktop-ui/src/quarantine/QuarantinePanel.tsx");
    const helper = readText("apps/desktop-ui/src/quarantine/quarantine-receive-fetch-preview-lab-prove.ts");
    expect(helper).toContain("proveQuarantineReceiveFetchPreviewLab");
    expect(helper).toContain("labDidFetch: true");
    expect(helper).toContain("previewOk: true");
    expect(helper).toContain("productionDhtPass: false");
    expect(panel).toContain("proveQuarantineReceiveFetchPreviewLab");
    expect(panel).toContain('data-testid="quarantine-prove-receive-fetch-preview-lab"');
    expect(panel).not.toMatch(/MainShell|@\/app\/features/);
  });

  it("lab soak never flips Pass flags · fetch+preview", async () => {
    const result = await runQuarantineReceiveFetchPreviewLabSoak();
    expect(result.ok).toBe(true);
    expect(result.labDidFetch).toBe(true);
    expect(result.previewOk).toBe(true);
    expect(result.productionDhtPass).toBe(false);
    expect(result.allowSystemOpen).toBe(false);
  });
});
