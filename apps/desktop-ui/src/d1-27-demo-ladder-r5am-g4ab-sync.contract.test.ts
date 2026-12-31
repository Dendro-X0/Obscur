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

describe("D1.27 demo-ladder sync after R5am+G4ab contract", () => {
  it("design locks R5am+G4ab criteria · Pass not claimed", () => {
    const design = readText("specs/backend/d1-27-demo-ladder-r5am-g4ab-sync-design-2026-11.md");
    const spec = readText("docs/frontend-spec-d1-27-demo-ladder-r5am-g4ab-sync.md");
    const recovery = readText("docs/program/product-acceleration-recovery-2026-11.md");
    const checklist = readText("docs/assets/demo/core-ops-2026-11/presenter-checklist.md");
    expect(design).toContain("verify:d1-27");
    expect(design).toContain("groups_conference_last_leave_end_after_restart_after_last_leave_end_after_restart_after_last_leave");
    expect(design).toContain("quarantine_receive_fetch_discard_refuse_all_then_re_receive_then_discard_refuse_preview_export_list_fetch_lab");
    expect(design).toContain("packagedDemoClaimable false");
    expect(design).toContain("operatorColdRunPass false");
    expect(design).not.toMatch(/packaged demo Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-prove-conference-last-leave-end-after-restart-after-last-leave-end-after-restart-after-last-leave");
    expect(spec).toContain("quarantine-prove-receive-fetch-discard-refuse-all-then-re-receive-then-discard-refuse-preview-export-list-fetch-lab");
    expect(recovery).toContain("D1.27");
    expect(checklist).toContain("verify:d1-27");
    expect(checklist).toContain("verify:r5am");
    expect(checklist).toContain("verify:g4ab");
    expect(checklist).toContain("verify:d1-26");
  });

  it("ladder includes r5am g4ab d1-27 · readiness criteria present", () => {
    const readiness = evaluatePackagedDemoReadiness(remasterPackagedDemoReadinessInput());
    expect(PACKAGED_DEMO_VERIFY_LADDER).toContain("verify:r5am");
    expect(PACKAGED_DEMO_VERIFY_LADDER).toContain("verify:g4ab");
    expect(PACKAGED_DEMO_VERIFY_LADDER).toContain("verify:d1-27");
    expect(PACKAGED_DEMO_VERIFY_LADDER).toContain("verify:d1-26");
    expect(readiness.criteria.some((row) => row.id === "groups_conference_last_leave_end_after_restart_after_last_leave_end_after_restart_after_last_leave")).toBe(true);
    expect(readiness.criteria.some((row) => row.id === "quarantine_receive_fetch_discard_refuse_all_then_re_receive_then_discard_refuse_preview_export_list_fetch_lab")).toBe(true);
    expect(readiness.coreOpsReady).toBe(true);
    expect(readiness.packagedDemoClaimable).toBe(true);
    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:d1-27");
    expect(pkg).toMatch(/verify:demo-ladder[\s\S]*verify:r5am/);
    expect(pkg).toMatch(/verify:demo-ladder[\s\S]*verify:g4ab/);
  });

  it("cold-run soak includes R5am+G4ab · never invents Pass", async () => {
    const result = await runOperatorColdRunLabSoak();
    expect(result.ok).toBe(true);
    expect(result.packagedDemoClaimable).toBe(false);
    expect(result.operatorColdRunPass).toBe(false);
    expect(
      result.evaluation.criteria.some(
        (row) => row.id === "groups_conference_last_leave_end_after_restart_after_last_leave_end_after_restart_after_last_leave_ok" && row.state === "met",
      ),
    ).toBe(true);
    expect(
      result.evaluation.criteria.some(
        (row) => row.id === "quarantine_receive_fetch_discard_refuse_all_then_re_receive_then_discard_refuse_preview_export_list_fetch_lab_ok" && row.state === "met",
      ),
    ).toBe(true);
  });
});
