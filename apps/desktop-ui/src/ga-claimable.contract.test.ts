import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  GA_CLAIMABLE,
  GA_CLAIMABLE_ASK_ENV,
  GA_CLAIMABLE_COMPANY_DC_VERIFIED,
  GA_CLAIMABLE_CONTINUITY_LIVE_DELTA_INVENT,
  GA_CLAIMABLE_DATE,
  GA_CLAIMABLE_INVENT,
  GA_CLAIMABLE_NAMED_ASK,
  GA_CLAIMABLE_OLM_CLAIMABLE,
  GA_CLAIMABLE_OWNER,
  GA_CLAIMABLE_PARENT_EXIT,
  GA_CLAIMABLE_PARENTS,
  GA_CLAIMABLE_PLAN,
  GA_CLAIMABLE_POSTURE,
  GA_CLAIMABLE_PROOF_GATE,
  GA_CLAIMABLE_SFU_VIDEO_CLAIMABLE,
  GA_CLAIMABLE_SOFT_L3_FIXED_INVENT,
  GA_CLAIMABLE_STAMP,
  GA_CLAIMABLE_TIP,
  gaClaimable,
} from "./ga-claimable";
import { evaluateP0GaExitReadiness } from "./p0-ga-exit-readiness";
import { evaluateDcs6GaExitHonestyShelf } from "./dcs6-ga-exit-honesty-shelf";
import { GA_DEFER_ACK_GA_CLAIMABLE } from "./ga-defer-ack";
import { GA10_GA_CLAIMABLE } from "./ga10-packaged-stranger-cold-run";
import { GA2_GA_CLAIMABLE } from "./ga2-soft-l3-remount";
import { GA3_GA_CLAIMABLE } from "./ga3-continuity-ga";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("GA claimable flip · named ask · Soft invent false", () => {
  it("pins stamp · fences · tip · deferrals retained", () => {
    expect(GA_CLAIMABLE).toBe(true);
    expect(gaClaimable).toBe(true);
    expect(GA_CLAIMABLE_STAMP).toBe("ga-claimable");
    expect(GA_CLAIMABLE_NAMED_ASK).toBe("flip gaClaimable");
    expect(GA_CLAIMABLE_DATE).toBe("2026-12-29");
    expect(GA_CLAIMABLE_POSTURE).toBe("A_ga_with_deferrals");
    expect(GA_CLAIMABLE_PROOF_GATE).toBe("verify:ga-claimable");
    expect(GA_CLAIMABLE_OWNER).toContain("ga-claimable");
    expect(GA_CLAIMABLE_INVENT).toBe(false);
    expect(GA_CLAIMABLE_SOFT_L3_FIXED_INVENT).toBe(false);
    expect(GA_CLAIMABLE_CONTINUITY_LIVE_DELTA_INVENT).toBe(false);
    expect(GA_CLAIMABLE_OLM_CLAIMABLE).toBe(false);
    expect(GA_CLAIMABLE_SFU_VIDEO_CLAIMABLE).toBe(false);
    expect(GA_CLAIMABLE_COMPANY_DC_VERIFIED).toBe(false);
    expect(GA_CLAIMABLE_ASK_ENV).toBe(false);
    expect(GA_CLAIMABLE_PARENTS).toContain("p0-ga-exit-readiness");
    expect(GA_DEFER_ACK_GA_CLAIMABLE).toBe(false);
    expect(GA10_GA_CLAIMABLE).toBe(false);
    expect(GA2_GA_CLAIMABLE).toBe(false);
    expect(GA3_GA_CLAIMABLE).toBe(false);

    expect(existsSync(join(REPO_ROOT, GA_CLAIMABLE_TIP))).toBe(true);
    expect(existsSync(join(REPO_ROOT, GA_CLAIMABLE_PARENT_EXIT))).toBe(true);
    expect(existsSync(join(REPO_ROOT, GA_CLAIMABLE_PLAN))).toBe(true);
    expect(readText(GA_CLAIMABLE_TIP)).toMatch(/gaClaimable.*true|GA_CLAIMABLE = true/i);
    expect(readText("docs/program/obscur-v2-known-limitations.md")).toMatch(
      /gaClaimable[\s\S]*true/i,
    );
    expect(readText("docs/program/ga-release-checklist-2026-12.md")).toMatch(
      /\*\*gaClaimable\*\*[\s\S]*\*\*true\*\*/,
    );
    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:ga-claimable");
  });

  it("P0 classifier GaClaimableLanded · DCS6 shelf reflects flip", () => {
    const ready = evaluateP0GaExitReadiness();
    expect(ready.classification).toBe("GaClaimableLanded");
    expect(ready.gaClaimable).toBe(true);
    expect(ready.gaClaimableInvent).toBe(false);
    expect(ready.askEnv).toBe(false);
    expect(ready.owedCount).toBe(0);
    expect(ready.gaDeferAckRetained).toBe(true);

    const shelf = evaluateDcs6GaExitHonestyShelf();
    expect(shelf.classification).toBe("Ready");
    expect(shelf.gaClaimable).toBe(true);
    expect(shelf.gaDeferAckRetained).toBe(true);
    expect(shelf.blockReason).toBe("none");
  });
});
