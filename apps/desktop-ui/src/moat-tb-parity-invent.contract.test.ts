/**
 * TBP1 — TB parity named ask · invent refused.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  CAPA,
  CLAIMABLE_AS_PASS_INVENT,
} from "./moat-claimable-as-pass-invent";
import {
  MOAT_PASS_CLAIMABLE,
  MPP1,
  MPP1_TB_PARITY,
} from "./moat-pass";
import { MOAT_CLAIMABLE_RETAINED, MRS1 } from "./moat-retained-status";
import {
  TOR_VERIFIED_PASS_CLAIM_TB_PARITY,
} from "./tor-verified-pass-claim";
import {
  TOR_VERIFIED_PASS_RETAINED,
  TVRS_TB_PARITY,
} from "./tor-verified-retained-status";
import {
  TB_PARITY_CLAIMABLE,
  TB_PARITY_COMPLETE,
  TB_PARITY_INVENT,
  TBP1,
  TBP1_ASK_ENV,
  TBP1_BRIDGEDB_INVENT,
  TBP1_CAPTCHA_INVENT,
  TBP1_CLAIMABLE_AS_PASS,
  TBP1_GA_CLAIMABLE,
  TBP1_MAIN_SHELL_DUMP,
  TBP1_MOAT_PASS_INVENT,
  TBP1_NAMED_ASK,
  TBP1_PROOF_GATE,
  TBP1_RESOAK,
  TBP1_RETAINED_TIPS,
  TBP1_STAMP,
  TBP1_SURFACES,
  TBP1_TOR_VERIFIED_INVENT,
} from "./moat-tb-parity-invent";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("TBP1 · TB parity invent refused", () => {
  it("pins TB parity invent false · CAPA/MPP1a/TVRS retained · no ENV/re-soak", () => {
    const tip = "docs/handoffs/session-checkpoint-2026-12-12-moat-tb-parity-invent.md";
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(tip)).toContain("TB_PARITY_INVENT");
    expect(readText(tip)).toContain("TB_PARITY_COMPLETE");
    expect(readText(tip)).toMatch(/invent refused|≠ TB parity/i);

    expect(TBP1).toBe(true);
    expect(TB_PARITY_INVENT).toBe(false);
    expect(TB_PARITY_CLAIMABLE).toBe(false);
    expect(TB_PARITY_COMPLETE).toBe(false);
    expect(TBP1_MOAT_PASS_INVENT).toBe(false);
    expect(TBP1_CLAIMABLE_AS_PASS).toBe(false);
    expect(TBP1_CAPTCHA_INVENT).toBe(false);
    expect(TBP1_BRIDGEDB_INVENT).toBe(false);
    expect(TBP1_TOR_VERIFIED_INVENT).toBe(false);
    expect(TBP1_ASK_ENV).toBe(false);
    expect(TBP1_RESOAK).toBe(false);
    expect(TBP1_GA_CLAIMABLE).toBe(false);
    expect(TBP1_MAIN_SHELL_DUMP).toBe(false);
    expect(TBP1_NAMED_ASK).toBe("TB parity");
    expect(TBP1_PROOF_GATE).toBe("verify:tbp1");
    expect(TBP1_STAMP).toBe("tbp1");

    expect(CAPA).toBe(true);
    expect(CLAIMABLE_AS_PASS_INVENT).toBe(false);
    expect(MPP1).toBe(true);
    expect(MPP1_TB_PARITY).toBe(false);
    expect(MOAT_PASS_CLAIMABLE).toBe(false);
    expect(MRS1).toBe(true);
    expect(MOAT_CLAIMABLE_RETAINED).toBe(true);
    expect(TOR_VERIFIED_PASS_RETAINED).toBe(true);
    expect(TVRS_TB_PARITY).toBe(false);
    expect(TOR_VERIFIED_PASS_CLAIM_TB_PARITY).toBe(false);

    for (const retained of TBP1_RETAINED_TIPS) {
      expect(existsSync(join(REPO_ROOT, retained))).toBe(true);
    }
    expect(readText(TBP1_RETAINED_TIPS[1])).toMatch(/TB parity/);
    expect([...TBP1_SURFACES]).toEqual([
      "moat-tb-parity-invent",
      "TB_PARITY_INVENT",
      "TB_PARITY_COMPLETE",
      "torVerifiedClaimable",
    ]);
  });
});
