import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import {
  evaluatePackagedDemoReadiness,
  PACKAGED_DEMO_VERIFY_LADDER,
  remasterPackagedDemoReadinessInput,
} from "./shell/packaged-demo-readiness";
import { runOperatorColdRunLabSoak } from "./shell/operator-cold-run";

const REPO = join(__dirname, "..", "..", "..");
const readText = (rel: string): string => readFileSync(join(REPO, rel), "utf8");

describe("D1.4 demo-ladder sync after G4e contract", () => {
  it("design locks G4e criteria · Pass not claimed", () => {
    const design = readText("specs/backend/d1-4-demo-ladder-g4e-sync-design-2026-11.md");
    const spec = readText("docs/frontend-spec-d1-4-demo-ladder-g4e-sync.md");
    const recovery = readText("docs/program/product-acceleration-recovery-2026-11.md");
    const checklist = readText("docs/assets/demo/core-ops-2026-11/presenter-checklist.md");
    expect(design).toContain("verify:d1-4");
    expect(design).toContain("files_offer_by_hash");
    expect(design).toContain("packagedDemoClaimable false");
    expect(design).toContain("operatorColdRunPass false");
    expect(design).not.toMatch(/packaged demo Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("quarantine-offer-cas-hash");
    expect(recovery).toContain("D1.4");
    expect(checklist).toContain("verify:d1-4");
    expect(checklist).toContain("verify:g4e");
    expect(checklist).toContain("verify:d1-3");
  });

  it("ladder includes g4e d1-4 · readiness criteria present", () => {
    const readiness = evaluatePackagedDemoReadiness(remasterPackagedDemoReadinessInput());
    expect(PACKAGED_DEMO_VERIFY_LADDER).toContain("verify:g4e");
    expect(PACKAGED_DEMO_VERIFY_LADDER).toContain("verify:d1-4");
    expect(PACKAGED_DEMO_VERIFY_LADDER).toContain("verify:d1-3");
    expect(readiness.criteria.some((row) => row.id === "files_offer_by_hash")).toBe(true);
    expect(readiness.coreOpsReady).toBe(true);
    expect(readiness.packagedDemoClaimable).toBe(true);
    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:d1-4");
    expect(pkg).toMatch(/verify:demo-ladder[\s\S]*verify:g4e/);
  });

  it("cold-run soak includes G4e · never invents Pass", async () => {
    const result = await runOperatorColdRunLabSoak();
    expect(result.ok).toBe(true);
    expect(result.packagedDemoClaimable).toBe(false);
    expect(result.operatorColdRunPass).toBe(false);
    expect(
      result.evaluation.criteria.some(
        (row) => row.id === "files_offer_by_hash_ok" && row.state === "met",
      ),
    ).toBe(true);
  });
});
