/**
 * MPP1b — multi-profile Pass stamped · claimable true · face stamps true.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { AV_CLAIMABLE } from "./av-pass";
import {
  MPP1,
  MPP1_ASK_ENV,
  MPP1_AV_PASS_REVOKE,
  MPP1_GA_CLAIMABLE,
  MPP1_ISOLATION_CHECKLIST,
  MPP1_MAIN_SHELL_DUMP,
  MPP1_NAMED_ASK,
  MPP1_OWNER,
  MPP1_PROOF_GATE,
  MPP1_RETAINED_TIPS,
  MPP1_SOFT_L3_INVENT,
  MPP1_STAMP,
  MPP1A_OBSERVED,
  MULTI_PROFILE_PASS_CLAIMABLE,
  MULTI_PROFILE_PASS_INVENT,
  classifyMpp1Readiness,
} from "./multi-profile-pass";
import { NATIVE_FACES_WAVE2_MULTI_PROFILE_PASS } from "./native-faces-wave2";
import { PRODUCT_FACES_WAVE1_MULTI_PROFILE_PASS } from "./product-faces-wave1";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("MPP1 · multi-profile Pass · stamped · claimable true", () => {
  it("stamps mpp1b · Pass · face stamps true · invent false", () => {
    expect(MPP1).toBe(true);
    expect(MPP1_STAMP).toBe("mpp1b");
    expect(MPP1_PROOF_GATE).toBe("verify:multi-profile-pass");
    expect(MPP1_NAMED_ASK).toBe("multi-profile Pass");
    expect(MULTI_PROFILE_PASS_CLAIMABLE).toBe(true);
    expect(MULTI_PROFILE_PASS_INVENT).toBe(false);
    expect(MPP1_ASK_ENV).toBe(false);
    expect(MPP1_SOFT_L3_INVENT).toBe(false);
    expect(MPP1_GA_CLAIMABLE).toBe(false);
    expect(MPP1_MAIN_SHELL_DUMP).toBe(false);
    expect(MPP1_AV_PASS_REVOKE).toBe(false);
    expect(MPP1_OWNER).toContain("multi-profile-pass.ts");
    expect(MPP1_ISOLATION_CHECKLIST.length).toBeGreaterThanOrEqual(6);
    expect(MPP1_ISOLATION_CHECKLIST).toContain("dual_hard_profile_windows");
    expect(MPP1_ISOLATION_CHECKLIST).toContain("cross_window_product_path_observed");

    expect(PRODUCT_FACES_WAVE1_MULTI_PROFILE_PASS).toBe(true);
    expect(NATIVE_FACES_WAVE2_MULTI_PROFILE_PASS).toBe(true);
    expect(AV_CLAIMABLE).toBe(true);

    const observed = classifyMpp1Readiness(MPP1A_OBSERVED);
    expect(observed.classification).toBe("Pass");
    expect(observed.blockReason).toBe("none");
    expect(observed.multiProfilePassClaimable).toBe(true);
    expect(observed.dualWindowEyesObserved).toBe(true);
    expect(observed.isolationChecklistReady).toBe(true);

    const blocked = classifyMpp1Readiness({
      dualWindowEyesObserved: false,
      isolationChecklistReady: false,
    });
    expect(blocked.classification).toBe("Blocked");
    expect(blocked.blockReason).toBe("isolation_checklist");
    expect(blocked.multiProfilePassClaimable).toBe(false);

    const unstamped = classifyMpp1Readiness({
      ...MPP1A_OBSERVED,
      umbrellaClaimable: false,
    });
    expect(unstamped.classification).toBe("Ready");
    expect(unstamped.multiProfilePassClaimable).toBe(false);
  });

  it("pins design · frontend · tip · retained parents", () => {
    const design = "specs/backend/multi-profile-pass-design-2026-12.md";
    const spec = "docs/frontend-spec-multi-profile-pass.md";
    const tip = "docs/handoffs/session-checkpoint-2026-12-13-multi-profile-pass.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(design)).toContain("MPP1");
    expect(readText(design)).toContain("MULTI_PROFILE_PASS_CLAIMABLE");
    expect(readText(design)).toContain("true");
    expect(readText(design)).toContain("isolation checklist");
    expect(readText(spec)).toContain("verify:multi-profile-pass");
    expect(readText(tip)).toContain("Pass");
    expect(readText(tip)).toContain("MULTI_PROFILE_PASS_CLAIMABLE");
    expect(readText(tip)).toContain("true");
    expect(readText(tip)).toContain("≠ ask ENV");

    for (const retained of MPP1_RETAINED_TIPS) {
      expect(existsSync(join(REPO_ROOT, retained))).toBe(true);
    }
  });
});
