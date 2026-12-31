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

describe("D1.5 demo-ladder sync after R5q+G4f contract", () => {
  it("design locks R5q+G4f criteria · Pass not claimed", () => {
    const design = readText("specs/backend/d1-5-demo-ladder-r5q-g4f-sync-design-2026-11.md");
    const spec = readText("docs/frontend-spec-d1-5-demo-ladder-r5q-g4f-sync.md");
    const recovery = readText("docs/program/product-acceleration-recovery-2026-11.md");
    const checklist = readText("docs/assets/demo/core-ops-2026-11/presenter-checklist.md");
    expect(design).toContain("verify:d1-5");
    expect(design).toContain("groups_conference_roster");
    expect(design).toContain("quarantine_export_consent");
    expect(design).toContain("packagedDemoClaimable false");
    expect(design).toContain("operatorColdRunPass false");
    expect(design).not.toMatch(/packaged demo Pass\s*\*\*Pass\*\*/);
    expect(spec).toContain("groups-prove-conference-roster");
    expect(spec).toContain("quarantine-prove-export-consent");
    expect(recovery).toContain("D1.5");
    expect(checklist).toContain("verify:d1-5");
    expect(checklist).toContain("verify:r5q");
    expect(checklist).toContain("verify:g4f");
    expect(checklist).toContain("verify:d1-4");
  });

  it("ladder includes r5q g4f d1-5 · readiness criteria present", () => {
    const readiness = evaluatePackagedDemoReadiness(remasterPackagedDemoReadinessInput());
    expect(PACKAGED_DEMO_VERIFY_LADDER).toContain("verify:r5q");
    expect(PACKAGED_DEMO_VERIFY_LADDER).toContain("verify:g4f");
    expect(PACKAGED_DEMO_VERIFY_LADDER).toContain("verify:d1-5");
    expect(PACKAGED_DEMO_VERIFY_LADDER).toContain("verify:d1-4");
    expect(readiness.criteria.some((row) => row.id === "groups_conference_roster")).toBe(true);
    expect(readiness.criteria.some((row) => row.id === "quarantine_export_consent")).toBe(true);
    expect(readiness.coreOpsReady).toBe(true);
    expect(readiness.packagedDemoClaimable).toBe(true);
    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:d1-5");
    expect(pkg).toMatch(/verify:demo-ladder[\s\S]*verify:r5q/);
    expect(pkg).toMatch(/verify:demo-ladder[\s\S]*verify:g4f/);
  });

  it("cold-run soak includes R5q+G4f · never invents Pass", async () => {
    const result = await runOperatorColdRunLabSoak();
    expect(result.ok).toBe(true);
    expect(result.packagedDemoClaimable).toBe(false);
    expect(result.operatorColdRunPass).toBe(false);
    expect(
      result.evaluation.criteria.some(
        (row) => row.id === "groups_conference_roster_ok" && row.state === "met",
      ),
    ).toBe(true);
    expect(
      result.evaluation.criteria.some(
        (row) => row.id === "quarantine_export_consent_ok" && row.state === "met",
      ),
    ).toBe(true);
  });
});
