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

describe("D1.8 demo-ladder sync after R5t+G4i contract", () => {
  it("design locks R5t+G4i criteria · Pass not claimed", () => {
    const design = readText("specs/backend/d1-8-demo-ladder-r5t-g4i-sync-design-2026-11.md");
    const spec = readText("docs/frontend-spec-d1-8-demo-ladder-r5t-g4i-sync.md");
    const recovery = readText("docs/program/product-acceleration-recovery-2026-11.md");
    const checklist = readText("docs/assets/demo/core-ops-2026-11/presenter-checklist.md");
    expect(design).toContain("verify:d1-8");
    expect(design).toContain("groups_conference_leave_member");
    expect(design).toContain("quarantine_receive_fetch_handoff");
    expect(design).toContain("packagedDemoClaimable false");
    expect(design).toContain("operatorColdRunPass false");
    expect(design).not.toMatch(/packaged demo Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-leave-conference-member");
    expect(spec).toContain("quarantine-prove-receive-fetch-handoff");
    expect(recovery).toContain("D1.8");
    expect(checklist).toContain("verify:d1-8");
    expect(checklist).toContain("verify:r5t");
    expect(checklist).toContain("verify:g4i");
    expect(checklist).toContain("verify:d1-7");
  });

  it("ladder includes r5t g4i d1-8 · readiness criteria present", () => {
    const readiness = evaluatePackagedDemoReadiness(remasterPackagedDemoReadinessInput());
    expect(PACKAGED_DEMO_VERIFY_LADDER).toContain("verify:r5t");
    expect(PACKAGED_DEMO_VERIFY_LADDER).toContain("verify:g4i");
    expect(PACKAGED_DEMO_VERIFY_LADDER).toContain("verify:d1-8");
    expect(PACKAGED_DEMO_VERIFY_LADDER).toContain("verify:d1-7");
    expect(readiness.criteria.some((row) => row.id === "groups_conference_leave_member")).toBe(true);
    expect(readiness.criteria.some((row) => row.id === "quarantine_receive_fetch_handoff")).toBe(true);
    expect(readiness.coreOpsReady).toBe(true);
    expect(readiness.packagedDemoClaimable).toBe(true);
    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:d1-8");
    expect(pkg).toMatch(/verify:demo-ladder[\s\S]*verify:r5t/);
    expect(pkg).toMatch(/verify:demo-ladder[\s\S]*verify:g4i/);
  });

  it("cold-run soak includes R5t+G4i · never invents Pass", async () => {
    const result = await runOperatorColdRunLabSoak();
    expect(result.ok).toBe(true);
    expect(result.packagedDemoClaimable).toBe(false);
    expect(result.operatorColdRunPass).toBe(false);
    expect(
      result.evaluation.criteria.some(
        (row) => row.id === "groups_conference_leave_member_ok" && row.state === "met",
      ),
    ).toBe(true);
    expect(
      result.evaluation.criteria.some(
        (row) => row.id === "quarantine_receive_fetch_handoff_ok" && row.state === "met",
      ),
    ).toBe(true);
  });
});
