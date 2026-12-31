/**
 * MPP1a — Moat Pass named ask · Pass stamp refused · claimable retained ≠ Pass.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { BRIDGEDB_INVENT, BDB1 } from "./moat-bridgedb-invent";
import { CAPTCHA_INVENT, CAP1 } from "./moat-captcha-invent";
import {
  MOAT_CLAIMABLE_RETAINED,
  MOAT_PASS_CLAIMABLE as MRS1_MOAT_PASS_CLAIMABLE,
  MOAT_PASS_INVENT as MRS1_MOAT_PASS_INVENT,
  MRS1,
} from "./moat-retained-status";
import { TOR_VERIFIED_PASS_RETAINED } from "./tor-verified-retained-status";
import { MOAT_CLAIMABLE } from "./tor/tor-moat-honesty";
import {
  MOAT_PASS_CLAIMABLE,
  MOAT_PASS_INVENT,
  MPP1,
  MPP1_ASK_ENV,
  MPP1_BRIDGEDB_INVENT,
  MPP1_CAPTCHA_INVENT,
  MPP1_CLAIMABLE_AS_PASS,
  MPP1_GA_CLAIMABLE,
  MPP1_MAIN_SHELL_DUMP,
  MPP1_NAMED_ASK,
  MPP1_PROOF_GATE,
  MPP1_RESOAK,
  MPP1_RETAINED_TIPS,
  MPP1_STAMP,
  MPP1_SURFACES,
  MPP1_TB_PARITY,
  MPP1_TOR_VERIFIED_INVENT,
  MPP1A_OBSERVED,
  classifyMpp1Readiness,
} from "./moat-pass";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("MPP1 · Moat Pass · MPP1a · Pass stamp refused", () => {
  it("pins Pass invent false · claimable retained ≠ Pass · no ENV/re-soak", () => {
    const tip = "docs/handoffs/session-checkpoint-2026-12-12-moat-pass.md";
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(tip)).toContain("MOAT_PASS_CLAIMABLE");
    expect(readText(tip)).toContain("Pass stamp refused");
    expect(readText(tip)).toContain("Moat Pass");

    expect(MPP1).toBe(true);
    expect(MOAT_PASS_INVENT).toBe(false);
    expect(MOAT_PASS_CLAIMABLE).toBe(false);
    expect(MPP1_CLAIMABLE_AS_PASS).toBe(false);
    expect(MPP1_CAPTCHA_INVENT).toBe(false);
    expect(MPP1_BRIDGEDB_INVENT).toBe(false);
    expect(MPP1_TB_PARITY).toBe(false);
    expect(MPP1_TOR_VERIFIED_INVENT).toBe(false);
    expect(MPP1_ASK_ENV).toBe(false);
    expect(MPP1_RESOAK).toBe(false);
    expect(MPP1_GA_CLAIMABLE).toBe(false);
    expect(MPP1_MAIN_SHELL_DUMP).toBe(false);
    expect(MPP1_NAMED_ASK).toBe("Moat Pass");
    expect(MPP1_PROOF_GATE).toBe("verify:mpp1");
    expect(MPP1_STAMP).toBe("mpp1a");

    expect(MRS1).toBe(true);
    expect(MOAT_CLAIMABLE).toBe(true);
    expect(MOAT_CLAIMABLE_RETAINED).toBe(true);
    expect(MRS1_MOAT_PASS_INVENT).toBe(false);
    expect(MRS1_MOAT_PASS_CLAIMABLE).toBe(false);
    expect(CAP1).toBe(true);
    expect(CAPTCHA_INVENT).toBe(false);
    expect(BDB1).toBe(true);
    expect(BRIDGEDB_INVENT).toBe(false);
    expect(TOR_VERIFIED_PASS_RETAINED).toBe(true);

    for (const retained of MPP1_RETAINED_TIPS) {
      expect(existsSync(join(REPO_ROOT, retained))).toBe(true);
    }
    expect([...MPP1_SURFACES]).toEqual([
      "moat-pass",
      "MOAT_PASS_CLAIMABLE",
      "MOAT_CLAIMABLE",
      "TorPreferencePanel",
    ]);
  });

  it("readiness classifier refuses Pass · observed is parked_full_product", () => {
    const observed = classifyMpp1Readiness(MPP1A_OBSERVED);
    expect(observed.classification).toBe("Blocked");
    expect(observed.blockReason).toBe("parked_full_product");
    expect(observed.moatPassClaimable).toBe(false);
    expect(observed.moatClaimableRetained).toBe(true);
    expect(observed.detail).toContain("PARKED");

    const captchaFence = classifyMpp1Readiness({
      ...MPP1A_OBSERVED,
      captchaInvent: true,
    });
    expect(captchaFence.blockReason).toBe("captcha_bridgedb");
    expect(captchaFence.moatPassClaimable).toBe(false);
  });
});
