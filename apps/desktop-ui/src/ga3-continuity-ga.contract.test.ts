import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  classifyGa3ContinuityReadiness,
  GA3,
  GA3_CONTINUITY_GA_CLAIMABLE,
  GA3_CONTINUITY_GA_PASS,
  GA3_CONTINUITY_PASS_TIP_RETAINED,
  GA3_GA_CLAIMABLE,
  GA3_L4_NAMED_ASK_ENV,
  GA3_LIVE_DELTA_INVENT,
  GA3_M4B_L3_PASS_RETAINED,
  GA3_MAIN_SHELL_DUMP,
  GA3_NAMED_ASK,
  GA3_OWNER,
  GA3_PASS_INVENT,
  GA3_PASS_STAMP,
  GA3_PROOF_GATE,
  GA3_STAMP,
  GA3_SURFACES,
} from "./ga3-continuity-ga";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("GA3 · Continuity GA Pass · GA3c stamp", () => {
  it("pins design · frontend · Continuity GA Pass stamp · parents retained · ga false", () => {
    const design = "specs/backend/ga3-continuity-ga-design-2026-12.md";
    const spec = "docs/frontend-spec-ga3-continuity-ga.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(readText(design)).toContain("GA3");
    expect(readText(design)).toContain("continuityGaClaimable");
    expect(readText(design)).toContain("GA3c");
    expect(readText(design)).toContain("CLOSED");
    expect(readText(design)).toContain("Blocked (l4_env)");
    expect(readText(spec)).toContain("verify:ga3");
    expect(GA3).toBe(true);
    expect(GA3_PASS_INVENT).toBe(false);
    expect(GA3_CONTINUITY_GA_CLAIMABLE).toBe(true);
    expect(GA3_CONTINUITY_GA_PASS).toBe(true);
    expect(GA3_PASS_STAMP).toBe("ga3c");
    expect(GA3_LIVE_DELTA_INVENT).toBe(false);
    expect(GA3_CONTINUITY_PASS_TIP_RETAINED).toBe(true);
    expect(GA3_M4B_L3_PASS_RETAINED).toBe(true);
    expect(GA3_MAIN_SHELL_DUMP).toBe(false);
    expect(GA3_GA_CLAIMABLE).toBe(false);
    expect(GA3_NAMED_ASK).toBe("GA3 Continuity");
    expect(GA3_PROOF_GATE).toBe("verify:ga3");
    expect(GA3_OWNER).toContain("ga3-continuity-ga-l4-soak");
    expect(existsSync(join(REPO_ROOT, "scripts/ga3-continuity-ga-l4-soak.mjs"))).toBe(true);
    expect(GA3_STAMP).toBe("ga3");
    expect(GA3_L4_NAMED_ASK_ENV).toBe("OBSCUR_CONTINUITY_LIVE_L4_NAMED_ASK");
    expect([...GA3_SURFACES]).toEqual([
      "ga3-continuity-ga",
      "OBSCUR_CONTINUITY_LIVE_L4_NAMED_ASK",
      "continuityGaClaimable",
    ]);
  });

  it("probe invent fence · soak continuityGaClaimable true · checklist CLOSED", () => {
    const blocked = classifyGa3ContinuityReadiness({
      cdpAReachable: false,
      cdpBReachable: false,
      packagedOrTwoHostReady: false,
    });
    expect(blocked.classification).toBe("Blocked");
    expect(blocked.blockReason).toBe("operator");
    expect(blocked.continuityGaClaimable).toBe(false);
    expect(blocked.detail).toContain("CDP :9230");

    const dualOnly = classifyGa3ContinuityReadiness({
      cdpAReachable: true,
      cdpBReachable: true,
      packagedOrTwoHostReady: false,
    });
    expect(dualOnly.classification).toBe("Blocked");
    expect(dualOnly.blockReason).toBe("l4_env");
    expect(dualOnly.continuityGaClaimable).toBe(false);
    expect(dualOnly.detail).toContain("packaged");

    const readyPreflight = classifyGa3ContinuityReadiness({
      cdpAReachable: true,
      cdpBReachable: true,
      packagedOrTwoHostReady: true,
    });
    expect(readyPreflight.classification).toBe("Ready");
    expect(readyPreflight.continuityGaClaimable).toBe(false);

    const soak = "docs/handoffs/ga3-continuity-ga-soak-latest.md";
    expect(existsSync(join(REPO_ROOT, soak))).toBe(true);
    expect(readText(soak)).toContain("Pass");
    expect(readText(soak)).toContain("continuityGaClaimable: true");

    const soakJson = JSON.parse(
      readText("docs/handoffs/ga3-continuity-ga-soak-latest.json"),
    ) as {
      continuityGaClaimable?: boolean;
      continuityGaPassStamped?: boolean;
      continuityGaPassStamp?: string;
      verdict?: string;
    };
    expect(soakJson.verdict).toBe("Pass");
    expect(soakJson.continuityGaClaimable).toBe(true);
    expect(soakJson.continuityGaPassStamped).toBe(true);
    expect(soakJson.continuityGaPassStamp).toBe("ga3c");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:ga3");

    const checklist = readText("docs/program/ga-release-checklist-2026-12.md");
    expect(checklist).toContain("GA3");
    expect(checklist).toContain("CLOSED");
    expect(checklist).toContain("continuityGaClaimable true");
  });
});
