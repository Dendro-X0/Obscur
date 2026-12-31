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

describe("D1.2 demo-ladder sync after R5o contract", () => {
  it("design locks Groups→SFU criterion · Pass not claimed", () => {
    const design = readText("specs/backend/d1-2-demo-ladder-r5o-sync-design-2026-11.md");
    const spec = readText("docs/frontend-spec-d1-2-demo-ladder-r5o-sync.md");
    const recovery = readText("docs/program/product-acceleration-recovery-2026-11.md");
    const checklist = readText("docs/assets/demo/core-ops-2026-11/presenter-checklist.md");
    expect(design).toContain("verify:d1-2");
    expect(design).toContain("groups_conference_sfu_wire");
    expect(design).toContain("packagedDemoClaimable false");
    expect(design).toContain("operatorColdRunPass false");
    expect(design).not.toMatch(/packaged demo Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("operator-cold-run-honesty");
    expect(recovery).toContain("D1.2");
    expect(checklist).toContain("verify:d1-2");
    expect(checklist).toContain("Start voice conference");
  });

  it("ladder includes r5n r5o r6e · readiness criterion present", () => {
    const readiness = evaluatePackagedDemoReadiness(remasterPackagedDemoReadinessInput());
    expect(PACKAGED_DEMO_VERIFY_LADDER).toContain("verify:r5n");
    expect(PACKAGED_DEMO_VERIFY_LADDER).toContain("verify:r5o");
    expect(PACKAGED_DEMO_VERIFY_LADDER).toContain("verify:r6e");
    expect(PACKAGED_DEMO_VERIFY_LADDER).toContain("verify:d1-2");
    expect(readiness.criteria.some((row) => row.id === "groups_conference_sfu_wire")).toBe(true);
    expect(readiness.coreOpsReady).toBe(true);
    expect(readiness.packagedDemoClaimable).toBe(true);
    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:d1-2");
    expect(pkg).toMatch(/verify:demo-ladder[\s\S]*verify:r5o/);
  });

  it("cold-run soak includes Groups→SFU · never invents Pass", async () => {
    const result = await runOperatorColdRunLabSoak();
    expect(result.ok).toBe(true);
    expect(result.packagedDemoClaimable).toBe(false);
    expect(result.operatorColdRunPass).toBe(false);
    expect(
      result.evaluation.criteria.some(
        (row) => row.id === "groups_conference_sfu_ok" && row.state === "met",
      ),
    ).toBe(true);
  });
});
