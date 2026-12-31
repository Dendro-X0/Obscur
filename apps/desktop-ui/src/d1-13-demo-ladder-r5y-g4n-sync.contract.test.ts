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

describe("D1.13 demo-ladder sync after R5y+G4n contract", () => {
  it("design locks R5y+G4n criteria · Pass not claimed", () => {
    const design = readText("specs/backend/d1-13-demo-ladder-r5y-g4n-sync-design-2026-11.md");
    const spec = readText("docs/frontend-spec-d1-13-demo-ladder-r5y-g4n-sync.md");
    const recovery = readText("docs/program/product-acceleration-recovery-2026-11.md");
    const checklist = readText("docs/assets/demo/core-ops-2026-11/presenter-checklist.md");
    expect(design).toContain("verify:d1-13");
    expect(design).toContain("groups_conference_last_leave_end");
    expect(design).toContain("quarantine_receive_fetch_discard_refuse_preview_lab");
    expect(design).toContain("packagedDemoClaimable false");
    expect(design).toContain("operatorColdRunPass false");
    expect(design).not.toMatch(/packaged demo Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-prove-conference-last-leave-end");
    expect(spec).toContain("quarantine-prove-receive-fetch-discard-refuse-preview-lab");
    expect(recovery).toContain("D1.13");
    expect(checklist).toContain("verify:d1-13");
    expect(checklist).toContain("verify:r5y");
    expect(checklist).toContain("verify:g4n");
    expect(checklist).toContain("verify:d1-12");
  });

  it("ladder includes r5y g4n d1-13 · readiness criteria present", () => {
    const readiness = evaluatePackagedDemoReadiness(remasterPackagedDemoReadinessInput());
    expect(PACKAGED_DEMO_VERIFY_LADDER).toContain("verify:r5y");
    expect(PACKAGED_DEMO_VERIFY_LADDER).toContain("verify:g4n");
    expect(PACKAGED_DEMO_VERIFY_LADDER).toContain("verify:d1-13");
    expect(PACKAGED_DEMO_VERIFY_LADDER).toContain("verify:d1-12");
    expect(readiness.criteria.some((row) => row.id === "groups_conference_last_leave_end")).toBe(true);
    expect(readiness.criteria.some((row) => row.id === "quarantine_receive_fetch_discard_refuse_preview_lab")).toBe(true);
    expect(readiness.coreOpsReady).toBe(true);
    expect(readiness.packagedDemoClaimable).toBe(true);
    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:d1-13");
    expect(pkg).toMatch(/verify:demo-ladder[\s\S]*verify:r5y/);
    expect(pkg).toMatch(/verify:demo-ladder[\s\S]*verify:g4n/);
  });

  it("cold-run soak includes R5y+G4n · never invents Pass", async () => {
    const result = await runOperatorColdRunLabSoak();
    expect(result.ok).toBe(true);
    expect(result.packagedDemoClaimable).toBe(false);
    expect(result.operatorColdRunPass).toBe(false);
    expect(
      result.evaluation.criteria.some(
        (row) => row.id === "groups_conference_last_leave_end_ok" && row.state === "met",
      ),
    ).toBe(true);
    expect(
      result.evaluation.criteria.some(
        (row) => row.id === "quarantine_receive_fetch_discard_refuse_preview_lab_ok" && row.state === "met",
      ),
    ).toBe(true);
  });
});
