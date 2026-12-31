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

describe("D1.7 demo-ladder sync after R5s+G4h contract", () => {
  it("design locks R5s+G4h criteria · Pass not claimed", () => {
    const design = readText("specs/backend/d1-7-demo-ladder-r5s-g4h-sync-design-2026-11.md");
    const spec = readText("docs/frontend-spec-d1-7-demo-ladder-r5s-g4h-sync.md");
    const recovery = readText("docs/program/product-acceleration-recovery-2026-11.md");
    const checklist = readText("docs/assets/demo/core-ops-2026-11/presenter-checklist.md");
    expect(design).toContain("verify:d1-7");
    expect(design).toContain("groups_conference_restart");
    expect(design).toContain("quarantine_receive_pointer");
    expect(design).toContain("packagedDemoClaimable false");
    expect(design).toContain("operatorColdRunPass false");
    expect(design).not.toMatch(/packaged demo Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-restart-voice-conference");
    expect(spec).toContain("quarantine-prove-receive-pointer");
    expect(recovery).toContain("D1.7");
    expect(checklist).toContain("verify:d1-7");
    expect(checklist).toContain("verify:r5s");
    expect(checklist).toContain("verify:g4h");
    expect(checklist).toContain("verify:d1-6");
  });

  it("ladder includes r5s g4h d1-7 · readiness criteria present", () => {
    const readiness = evaluatePackagedDemoReadiness(remasterPackagedDemoReadinessInput());
    expect(PACKAGED_DEMO_VERIFY_LADDER).toContain("verify:r5s");
    expect(PACKAGED_DEMO_VERIFY_LADDER).toContain("verify:g4h");
    expect(PACKAGED_DEMO_VERIFY_LADDER).toContain("verify:d1-7");
    expect(PACKAGED_DEMO_VERIFY_LADDER).toContain("verify:d1-6");
    expect(readiness.criteria.some((row) => row.id === "groups_conference_restart")).toBe(true);
    expect(readiness.criteria.some((row) => row.id === "quarantine_receive_pointer")).toBe(true);
    expect(readiness.coreOpsReady).toBe(true);
    expect(readiness.packagedDemoClaimable).toBe(true);
    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:d1-7");
    expect(pkg).toMatch(/verify:demo-ladder[\s\S]*verify:r5s/);
    expect(pkg).toMatch(/verify:demo-ladder[\s\S]*verify:g4h/);
  });

  it("cold-run soak includes R5s+G4h · never invents Pass", async () => {
    const result = await runOperatorColdRunLabSoak();
    expect(result.ok).toBe(true);
    expect(result.packagedDemoClaimable).toBe(false);
    expect(result.operatorColdRunPass).toBe(false);
    expect(
      result.evaluation.criteria.some(
        (row) => row.id === "groups_conference_restart_ok" && row.state === "met",
      ),
    ).toBe(true);
    expect(
      result.evaluation.criteria.some(
        (row) => row.id === "quarantine_receive_pointer_ok" && row.state === "met",
      ),
    ).toBe(true);
  });
});
