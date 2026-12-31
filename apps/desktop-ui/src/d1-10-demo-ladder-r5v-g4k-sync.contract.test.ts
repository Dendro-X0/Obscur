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

describe("D1.10 demo-ladder sync after R5v+G4k contract", () => {
  it("design locks R5v+G4k criteria · Pass not claimed", () => {
    const design = readText("specs/backend/d1-10-demo-ladder-r5v-g4k-sync-design-2026-11.md");
    const spec = readText("docs/frontend-spec-d1-10-demo-ladder-r5v-g4k-sync.md");
    const recovery = readText("docs/program/product-acceleration-recovery-2026-11.md");
    const checklist = readText("docs/assets/demo/core-ops-2026-11/presenter-checklist.md");
    expect(design).toContain("verify:d1-10");
    expect(design).toContain("groups_conference_leave_rejoin");
    expect(design).toContain("quarantine_receive_fetch_export_lab");
    expect(design).toContain("packagedDemoClaimable false");
    expect(design).toContain("operatorColdRunPass false");
    expect(design).not.toMatch(/packaged demo Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-leave-rejoin-conference-member");
    expect(spec).toContain("quarantine-prove-receive-fetch-export-lab");
    expect(recovery).toContain("D1.10");
    expect(checklist).toContain("verify:d1-10");
    expect(checklist).toContain("verify:r5v");
    expect(checklist).toContain("verify:g4k");
    expect(checklist).toContain("verify:d1-9");
  });

  it("ladder includes r5v g4k d1-10 · readiness criteria present", () => {
    const readiness = evaluatePackagedDemoReadiness(remasterPackagedDemoReadinessInput());
    expect(PACKAGED_DEMO_VERIFY_LADDER).toContain("verify:r5v");
    expect(PACKAGED_DEMO_VERIFY_LADDER).toContain("verify:g4k");
    expect(PACKAGED_DEMO_VERIFY_LADDER).toContain("verify:d1-10");
    expect(PACKAGED_DEMO_VERIFY_LADDER).toContain("verify:d1-9");
    expect(readiness.criteria.some((row) => row.id === "groups_conference_leave_rejoin")).toBe(true);
    expect(readiness.criteria.some((row) => row.id === "quarantine_receive_fetch_export_lab")).toBe(true);
    expect(readiness.coreOpsReady).toBe(true);
    expect(readiness.packagedDemoClaimable).toBe(true);
    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:d1-10");
    expect(pkg).toMatch(/verify:demo-ladder[\s\S]*verify:r5v/);
    expect(pkg).toMatch(/verify:demo-ladder[\s\S]*verify:g4k/);
  });

  it("cold-run soak includes R5v+G4k · never invents Pass", async () => {
    const result = await runOperatorColdRunLabSoak();
    expect(result.ok).toBe(true);
    expect(result.packagedDemoClaimable).toBe(false);
    expect(result.operatorColdRunPass).toBe(false);
    expect(
      result.evaluation.criteria.some(
        (row) => row.id === "groups_conference_leave_rejoin_ok" && row.state === "met",
      ),
    ).toBe(true);
    expect(
      result.evaluation.criteria.some(
        (row) => row.id === "quarantine_receive_fetch_export_lab_ok" && row.state === "met",
      ),
    ).toBe(true);
  });
});
