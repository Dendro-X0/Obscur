/**
 * CAPA — claimable-as-Pass invent fence · invent refused.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  MOAT_CLAIMABLE_RETAINED,
  MRS1,
} from "./moat-retained-status";
import {
  MOAT_PASS_CLAIMABLE,
  MPP1,
  MPP1_CLAIMABLE_AS_PASS,
  MPP1A_OBSERVED,
  classifyMpp1Readiness,
} from "./moat-pass";
import { MOAT_CLAIMABLE } from "./tor/tor-moat-honesty";
import {
  CAPA,
  CAPA_ASK_ENV,
  CAPA_BRIDGEDB_INVENT,
  CAPA_CAPTCHA_INVENT,
  CAPA_GA_CLAIMABLE,
  CAPA_MAIN_SHELL_DUMP,
  CAPA_MOAT_PASS_CLAIMABLE,
  CAPA_MOAT_PASS_INVENT,
  CAPA_NAMED_ASK,
  CAPA_PROOF_GATE,
  CAPA_RESOAK,
  CAPA_RETAINED_TIPS,
  CAPA_STAMP,
  CAPA_SURFACES,
  CAPA_TB_PARITY,
  CAPA_TOR_VERIFIED_INVENT,
  CLAIMABLE_AS_PASS_INVENT,
} from "./moat-claimable-as-pass-invent";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("CAPA · claimable-as-Pass invent refused", () => {
  it("pins claimable ≠ Pass · MPP1a retained · no ENV/re-soak", () => {
    const tip = "docs/handoffs/session-checkpoint-2026-12-12-moat-claimable-as-pass-invent.md";
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(tip)).toContain("CLAIMABLE_AS_PASS_INVENT");
    expect(readText(tip)).toContain("claimable-as-Pass");
    expect(readText(tip)).toMatch(/invent refused|≠ Pass/i);

    expect(CAPA).toBe(true);
    expect(CLAIMABLE_AS_PASS_INVENT).toBe(false);
    expect(CAPA_MOAT_PASS_INVENT).toBe(false);
    expect(CAPA_MOAT_PASS_CLAIMABLE).toBe(false);
    expect(CAPA_CAPTCHA_INVENT).toBe(false);
    expect(CAPA_BRIDGEDB_INVENT).toBe(false);
    expect(CAPA_TB_PARITY).toBe(false);
    expect(CAPA_TOR_VERIFIED_INVENT).toBe(false);
    expect(CAPA_ASK_ENV).toBe(false);
    expect(CAPA_RESOAK).toBe(false);
    expect(CAPA_GA_CLAIMABLE).toBe(false);
    expect(CAPA_MAIN_SHELL_DUMP).toBe(false);
    expect(CAPA_NAMED_ASK).toBe("claimable-as-Pass");
    expect(CAPA_PROOF_GATE).toBe("verify:capa");
    expect(CAPA_STAMP).toBe("capa");

    expect(MPP1).toBe(true);
    expect(MPP1_CLAIMABLE_AS_PASS).toBe(false);
    expect(MOAT_PASS_CLAIMABLE).toBe(false);
    expect(MRS1).toBe(true);
    expect(MOAT_CLAIMABLE).toBe(true);
    expect(MOAT_CLAIMABLE_RETAINED).toBe(true);

    const observed = classifyMpp1Readiness(MPP1A_OBSERVED);
    expect(observed.moatClaimableRetained).toBe(true);
    expect(observed.moatPassClaimable).toBe(false);
    expect(observed.blockReason).toBe("parked_full_product");

    for (const retained of CAPA_RETAINED_TIPS) {
      expect(existsSync(join(REPO_ROOT, retained))).toBe(true);
    }
    expect(readText(CAPA_RETAINED_TIPS[0])).toContain("Pass stamp refused");
    expect([...CAPA_SURFACES]).toEqual([
      "moat-claimable-as-pass-invent",
      "CLAIMABLE_AS_PASS_INVENT",
      "MPP1_CLAIMABLE_AS_PASS",
      "MOAT_CLAIMABLE",
    ]);
  });
});
