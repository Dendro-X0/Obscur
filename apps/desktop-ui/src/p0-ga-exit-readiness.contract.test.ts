import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { GA10_GA_BAR_ROWS } from "./shell/ga10-limitations-freshness-honesty";
import {
  evaluateP0GaExitReadiness,
  P0_GA_EXIT_BAR_SECTION1_ROWS,
  P0_GA_EXIT_READINESS_ASK_ENV,
  P0_GA_EXIT_READINESS_BAR,
  P0_GA_EXIT_READINESS_GA_CLAIMABLE,
  P0_GA_EXIT_READINESS_GA_CLAIMABLE_INVENT,
  P0_GA_EXIT_READINESS_LIMITATIONS,
  P0_GA_EXIT_READINESS_NAMED_ASK,
  P0_GA_EXIT_READINESS_OWNER,
  P0_GA_EXIT_READINESS_PASS_INVENT,
  P0_GA_EXIT_READINESS_PLAN,
  P0_GA_EXIT_READINESS_PROOF_GATE,
  P0_GA_EXIT_READINESS_STAMP,
} from "./p0-ga-exit-readiness";
import { GA_CLAIMABLE } from "./ga-claimable";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("P0 · GA exit readiness · bar §1 · named flip", () => {
  it("pins stamps · invent fences · limitations ACK language", () => {
    expect(P0_GA_EXIT_READINESS_STAMP).toBe("p0-ga-exit");
    expect(P0_GA_EXIT_READINESS_NAMED_ASK).toMatch(/P0 GA exit/);
    expect(P0_GA_EXIT_READINESS_PROOF_GATE).toBe("verify:p0-ga-exit-readiness");
    expect(P0_GA_EXIT_READINESS_OWNER).toContain("p0-ga-exit-readiness");
    expect(P0_GA_EXIT_READINESS_PASS_INVENT).toBe(false);
    expect(P0_GA_EXIT_READINESS_GA_CLAIMABLE).toBe(GA_CLAIMABLE);
    expect(P0_GA_EXIT_READINESS_GA_CLAIMABLE_INVENT).toBe(false);
    expect(P0_GA_EXIT_READINESS_ASK_ENV).toBe(false);
    expect(P0_GA_EXIT_BAR_SECTION1_ROWS.length).toBe(7);

    expect(existsSync(join(REPO_ROOT, P0_GA_EXIT_READINESS_PLAN))).toBe(true);
    expect(existsSync(join(REPO_ROOT, P0_GA_EXIT_READINESS_LIMITATIONS))).toBe(true);
    expect(existsSync(join(REPO_ROOT, P0_GA_EXIT_READINESS_BAR))).toBe(true);

    const limitations = readText(P0_GA_EXIT_READINESS_LIMITATIONS);
    expect(limitations).toContain("GA-defer (ACK)");
    expect(limitations).toContain("gaClaimable");
    expect(limitations).toMatch(/olmClaimable/i);
    expect(limitations).toMatch(/sfuVideoClaimable/i);

    const ga4 = GA10_GA_BAR_ROWS.find((r) => r.band.includes("GA4"));
    expect(ga4?.status).toContain("GA-defer (ACK)");
    expect(GA10_GA_BAR_ROWS.some((r) => r.band === "gaClaimable")).toBe(true);

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:p0-ga-exit-readiness");
  });

  it("classifier GaClaimableLanded after named flip", () => {
    const ready = evaluateP0GaExitReadiness();
    expect(ready.stamp).toBe("p0-ga-exit");
    expect(ready.posture).toBe("A_ga_with_deferrals");
    expect(ready.gaDeferAckRetained).toBe(true);
    expect(ready.gaClaimable).toBe(true);
    expect(ready.gaClaimableInvent).toBe(false);
    expect(ready.askEnv).toBe(false);
    expect(ready.owedCount).toBe(0);
    expect(ready.metCount).toBe(P0_GA_EXIT_BAR_SECTION1_ROWS.length);
    expect(ready.classification).toBe("GaClaimableLanded");
    expect(ready.blockReason).toBe("none");
    expect(ready.detail).toMatch(/GaClaimableLanded/);
    expect(ready.rows.every((r) => r.met)).toBe(true);
  });
});
