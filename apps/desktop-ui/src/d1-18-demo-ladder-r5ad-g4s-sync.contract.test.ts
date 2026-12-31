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

describe("D1.18 demo-ladder sync after R5ad+G4s contract", () => {
  it("design locks R5ad+G4s criteria · Pass not claimed", () => {
    const design = readText("specs/backend/d1-18-demo-ladder-r5ad-g4s-sync-design-2026-11.md");
    const spec = readText("docs/frontend-spec-d1-18-demo-ladder-r5ad-g4s-sync.md");
    const recovery = readText("docs/program/product-acceleration-recovery-2026-11.md");
    const checklist = readText("docs/assets/demo/core-ops-2026-11/presenter-checklist.md");
    expect(design).toContain("verify:d1-18");
    expect(design).toContain("groups_conference_full_refuse_after_restart_after_last_leave");
    expect(design).toContain("quarantine_receive_fetch_discard_refuse_preview_export_lab");
    expect(design).toContain("packagedDemoClaimable false");
    expect(design).toContain("operatorColdRunPass false");
    expect(design).not.toMatch(/packaged demo Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-prove-conference-full-refuse-after-restart-after-last-leave");
    expect(spec).toContain("quarantine-prove-receive-fetch-discard-refuse-preview-export-lab");
    expect(recovery).toContain("D1.18");
    expect(checklist).toContain("verify:d1-18");
    expect(checklist).toContain("verify:r5ad");
    expect(checklist).toContain("verify:g4s");
    expect(checklist).toContain("verify:d1-17");
  });

  it("ladder includes r5ad g4s d1-18 · readiness criteria present", () => {
    const readiness = evaluatePackagedDemoReadiness(remasterPackagedDemoReadinessInput());
    expect(PACKAGED_DEMO_VERIFY_LADDER).toContain("verify:r5ad");
    expect(PACKAGED_DEMO_VERIFY_LADDER).toContain("verify:g4s");
    expect(PACKAGED_DEMO_VERIFY_LADDER).toContain("verify:d1-18");
    expect(PACKAGED_DEMO_VERIFY_LADDER).toContain("verify:d1-17");
    expect(readiness.criteria.some((row) => row.id === "groups_conference_full_refuse_after_restart_after_last_leave")).toBe(true);
    expect(readiness.criteria.some((row) => row.id === "quarantine_receive_fetch_discard_refuse_preview_export_lab")).toBe(true);
    expect(readiness.coreOpsReady).toBe(true);
    expect(readiness.packagedDemoClaimable).toBe(true);
    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:d1-18");
    expect(pkg).toMatch(/verify:demo-ladder[\s\S]*verify:r5ad/);
    expect(pkg).toMatch(/verify:demo-ladder[\s\S]*verify:g4s/);
  });

  it("cold-run soak includes R5ad+G4s · never invents Pass", async () => {
    const result = await runOperatorColdRunLabSoak();
    expect(result.ok).toBe(true);
    expect(result.packagedDemoClaimable).toBe(false);
    expect(result.operatorColdRunPass).toBe(false);
    expect(
      result.evaluation.criteria.some(
        (row) => row.id === "groups_conference_full_refuse_after_restart_after_last_leave_ok" && row.state === "met",
      ),
    ).toBe(true);
    expect(
      result.evaluation.criteria.some(
        (row) => row.id === "quarantine_receive_fetch_discard_refuse_preview_export_lab_ok" && row.state === "met",
      ),
    ).toBe(true);
  });
});
