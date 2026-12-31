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

describe("D1.3 demo-ladder sync after G4d+R5p contract", () => {
  it("design locks G4d+R5p criteria · Pass not claimed", () => {
    const design = readText("specs/backend/d1-3-demo-ladder-g4d-r5p-sync-design-2026-11.md");
    const spec = readText("docs/frontend-spec-d1-3-demo-ladder-g4d-r5p-sync.md");
    const recovery = readText("docs/program/product-acceleration-recovery-2026-11.md");
    const checklist = readText("docs/assets/demo/core-ops-2026-11/presenter-checklist.md");
    expect(design).toContain("verify:d1-3");
    expect(design).toContain("files_fetch_by_hash");
    expect(design).toContain("groups_multiparty_peer_visibility");
    expect(design).toContain("packagedDemoClaimable false");
    expect(design).toContain("operatorColdRunPass false");
    expect(design).not.toMatch(/packaged demo Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("operator-cold-run-honesty");
    expect(recovery).toContain("D1.3");
    expect(checklist).toContain("verify:d1-3");
    expect(checklist).toContain("verify:r5p");
  });

  it("ladder includes g4d r5p d1-3 · readiness criteria present", () => {
    const readiness = evaluatePackagedDemoReadiness(remasterPackagedDemoReadinessInput());
    expect(PACKAGED_DEMO_VERIFY_LADDER).toContain("verify:g4d");
    expect(PACKAGED_DEMO_VERIFY_LADDER).toContain("verify:r5p");
    expect(PACKAGED_DEMO_VERIFY_LADDER).toContain("verify:d1-3");
    expect(readiness.criteria.some((row) => row.id === "files_fetch_by_hash")).toBe(true);
    expect(readiness.criteria.some((row) => row.id === "groups_multiparty_peer_visibility")).toBe(true);
    expect(readiness.coreOpsReady).toBe(true);
    expect(readiness.packagedDemoClaimable).toBe(true);
    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:d1-3");
    expect(pkg).toMatch(/verify:demo-ladder[\s\S]*verify:r5p/);
  });

  it("cold-run soak includes G4d+R5p · never invents Pass", async () => {
    const result = await runOperatorColdRunLabSoak();
    expect(result.ok).toBe(true);
    expect(result.packagedDemoClaimable).toBe(false);
    expect(result.operatorColdRunPass).toBe(false);
    expect(
      result.evaluation.criteria.some(
        (row) => row.id === "files_fetch_by_hash_ok" && row.state === "met",
      ),
    ).toBe(true);
    expect(
      result.evaluation.criteria.some(
        (row) => row.id === "groups_multiparty_peer_visibility_ok" && row.state === "met",
      ),
    ).toBe(true);
  });
});
