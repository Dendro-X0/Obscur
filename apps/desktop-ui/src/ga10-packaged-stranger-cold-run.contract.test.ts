import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  classifyGa10ColdRunReadiness,
  GA10,
  GA10_COLD_RUN_CLAIMABLE,
  GA10_DEPTH_OWED,
  GA10_ENV_ASK,
  GA10_FRESHNESS_HONESTY_WIRED,
  GA10_GA_CLAIM_CHECKLIST,
  GA10_GA_CLAIMABLE,
  GA10_LIMITATIONS_ALIGNED,
  GA10_MAIN_SHELL_DUMP,
  GA10_NAMED_ASK,
  GA10_OPERATOR_COLD_RUN_PASS_INVENT,
  GA10_OWNER,
  GA10_PACKAGED_EVIDENCE_READY,
  GA10_PACKAGED_FRESHNESS_GREEN,
  GA10_PASS_INVENT,
  GA10_PASS_STAMP,
  GA10_PASS_STAMP_REFUSED,
  GA10_PROOF_GATE,
  GA10_REOPEN_CLASSIFICATION,
  GA10_STALE_EXE_PASS_INVENT,
  GA10_STAMP,
  GA10_SURFACES,
  GA10_THIN_FACES_RETAINED,
  GA10B_LANDED,
  GA10B_STAMP,
  GA10C_BLOCK_REASON,
  GA10C_CLAIM_CHECKLIST_HONESTY,
  GA10C_CLASSIFICATION,
  GA10C_LANDED,
  GA10C_PASS_STAMP_REFUSED,
  GA10C_STAMP,
  GA10C_TIP,
  GA10D_OBSERVED,
  GA10D_STAMP,
  GA10E_STAMP,
  remasterGa10ColdRunReadinessInput,
} from "./ga10-packaged-stranger-cold-run";
import {
  GA10_GA_BAR_ROWS,
  remasterGa10FreshnessHonesty,
} from "./shell/ga10-limitations-freshness-honesty";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("GA10 · packaged stranger cold-run · GA10e Pass stamp · gaClaimable false", () => {
  it("pins design · Pass tip · named stamp · claim checklist honesty", () => {
    const design = "specs/backend/ga10-packaged-stranger-cold-run-design-2026-12.md";
    const tip = "docs/handoffs/ga10-packaged-cold-run-pass-latest.md";
    const checkpoint =
      "docs/handoffs/session-checkpoint-2026-12-13-ga10-pass-stamp.md";
    const reopen =
      "docs/handoffs/session-checkpoint-2026-12-13-stranger-live-ga10-reopen.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(existsSync(join(REPO_ROOT, checkpoint))).toBe(true);
    expect(existsSync(join(REPO_ROOT, reopen))).toBe(true);
    expect(readText(design)).toContain("GA10");
    expect(readText(design)).toContain("GA10e");
    expect(readText(tip)).toContain("Pass");
    expect(readText(tip)).toContain("gaClaimable");
    expect(readText(tip)).toContain("false");
    expect(readText(checkpoint)).toContain("GA10e");
    expect(GA10).toBe(true);
    expect(GA10_PASS_INVENT).toBe(false);
    expect(GA10_COLD_RUN_CLAIMABLE).toBe(true);
    expect(GA10_OPERATOR_COLD_RUN_PASS_INVENT).toBe(false);
    expect(GA10_GA_CLAIMABLE).toBe(false);
    expect(GA10_MAIN_SHELL_DUMP).toBe(false);
    expect(GA10_ENV_ASK).toBe(false);
    expect(GA10_STALE_EXE_PASS_INVENT).toBe(false);
    expect(GA10_LIMITATIONS_ALIGNED).toBe(true);
    expect(GA10_FRESHNESS_HONESTY_WIRED).toBe(true);
    expect(GA10D_STAMP).toBe("ga10d");
    expect(GA10E_STAMP).toBe("ga10e");
    expect(GA10_PASS_STAMP).toBe("ga10e");
    expect(GA10_PACKAGED_FRESHNESS_GREEN).toBe(true);
    expect(GA10_PACKAGED_EVIDENCE_READY).toBe(true);
    expect(GA10_REOPEN_CLASSIFICATION).toBe("Ready");
    expect(GA10_PASS_STAMP_REFUSED).toBe(false);
    expect(GA10C_STAMP).toBe("ga10c");
    expect(GA10C_PASS_STAMP_REFUSED).toBe(false);
    expect(GA10C_CLASSIFICATION).toBe("Ready");
    expect(GA10C_BLOCK_REASON).toBe("none");
    expect(GA10C_TIP).toContain("ga10-packaged-cold-run-pass-latest");
    expect(GA10C_CLAIM_CHECKLIST_HONESTY).toBe(true);
    expect(GA10_NAMED_ASK).toBe("GA10 Pass stamp");
    expect(GA10_PROOF_GATE).toBe("verify:ga10");
    expect(GA10_OWNER).toContain("operator-cold-run");
    expect(GA10_STAMP).toBe("ga10");
    expect(GA10B_STAMP).toBe("ga10b");
    expect(GA10_THIN_FACES_RETAINED).toContain("shell/operator-cold-run evaluateOperatorColdRun");
    expect(GA10B_LANDED).toContain("shell/Ga10LimitationsHonestyPanel");
    expect(GA10C_LANDED).toContain(
      "session-checkpoint-2026-12-13-ga10-pass-stamp.md",
    );
    expect(GA10_DEPTH_OWED).toEqual([]);
    expect(GA10_GA_CLAIM_CHECKLIST.some((row) => row.id === "gaClaimable")).toBe(true);
    expect(GA10_GA_CLAIM_CHECKLIST.find((row) => row.id === "gaClaimable")?.status).toBe(
      "false",
    );
    expect(GA10_GA_CLAIM_CHECKLIST.find((row) => row.id === "GA10")?.status).toMatch(
      /CLOSED/,
    );
    expect(GA10_GA_BAR_ROWS.length).toBeGreaterThanOrEqual(4);
    expect([...GA10_SURFACES]).toEqual([
      "ga10-packaged-stranger-cold-run",
      "operator-cold-run",
      "GA10_COLD_RUN_CLAIMABLE",
      "Ga10LimitationsHonestyPanel",
      "ga10e-pass-stamp",
    ]);
  });

  it("readiness Ready · named stamp claimable · Blocked paths stay false", () => {
    const remaster = classifyGa10ColdRunReadiness(remasterGa10ColdRunReadinessInput());
    expect(remaster.limitationsAligned).toBe(true);
    expect(remaster.packagedEvidenceReady).toBe(true);
    expect(remaster.classification).toBe("Ready");
    expect(remaster.blockReason).toBe("none");
    expect(remaster.coldRunClaimable).toBe(true);

    const observed = classifyGa10ColdRunReadiness(GA10D_OBSERVED);
    expect(observed.classification).toBe("Ready");
    expect(observed.coldRunClaimable).toBe(true);

    const blocked = classifyGa10ColdRunReadiness({
      thinFacesPresent: true,
      limitationsAligned: true,
      packagedEvidenceReady: false,
    });
    expect(blocked.classification).toBe("Blocked");
    expect(blocked.blockReason).toBe("operator");
    expect(blocked.coldRunClaimable).toBe(false);

    const freshnessUnstamped = remasterGa10FreshnessHonesty({
      packagedExeFresh: true,
      packagedEvidenceReady: true,
    });
    expect(freshnessUnstamped.coldRunClaimable).toBe(false);
    expect(freshnessUnstamped.staleExePassInvent).toBe(false);

    const freshnessStamped = remasterGa10FreshnessHonesty({
      packagedExeFresh: true,
      packagedEvidenceReady: true,
      namedPassStamp: true,
    });
    expect(freshnessStamped.coldRunClaimable).toBe(true);
    expect(freshnessStamped.blockReason).toBe("none");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:ga10");
    const checklist = readText("docs/program/ga-release-checklist-2026-12.md");
    expect(checklist).toContain("GA10");
    // Band invent fence stays false in GA10_GA_CLAIM_CHECKLIST; product flip is separate tip.
    expect(checklist).toMatch(/\*\*gaClaimable\*\*/);
    expect(GA10_GA_CLAIM_CHECKLIST.find((row) => row.id === "gaClaimable")?.status).toBe(
      "false",
    );
    expect(readText("apps/desktop-ui/src/shell/Ga10LimitationsHonestyPanel.tsx")).toContain(
      "GA10_COLD_RUN_CLAIMABLE",
    );
  });
});
