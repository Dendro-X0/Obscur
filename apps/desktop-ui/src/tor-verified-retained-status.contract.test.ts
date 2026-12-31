/**
 * TVRS — Tor Verified Pass named ask · retained · invent/re-soak refused.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { RELAYS_EYES_POLISH_WAVE1_TOR_VERIFIED } from "./relays-eyes-polish-wave1";
import {
  TOR_VERIFIED_PASS_CLAIMABLE_STAMP,
  TOR_VERIFIED_PASS_CLAIM_MOAT,
  TOR_VERIFIED_PASS_CLAIM_TB_PARITY,
} from "./tor-verified-pass-claim";
import { TOR_VERIFIED_PASS_CLAIMABLE } from "./tor-verified-tip-stranger-primary";
import {
  TOR_VERIFIED_PASS_INVENT,
  TOR_VERIFIED_PASS_RETAINED,
  TVRS,
  TVRS_ASK_ENV,
  TVRS_GA_CLAIMABLE,
  TVRS_MAIN_SHELL_DUMP,
  TVRS_MOAT,
  TVRS_NAMED_ASK,
  TVRS_PROOF_GATE,
  TVRS_RESOAK,
  TVRS_RETAINED_TIPS,
  TVRS_RLY1_AS_PASS,
  TVRS_STAMP,
  TVRS_SURFACES,
  TVRS_TB_PARITY,
} from "./tor-verified-retained-status";
import {
  CURRENT_T5_PACKAGED_ABC_EVIDENCE,
  evaluateTorT5VerifiedReadiness,
} from "./tor/tor-t5-verified-readiness";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("TVRS · Tor Verified Pass retained · invent refused", () => {
  it("pins retained Pass · invent false · RLY1 ≠ Pass · no ENV/re-soak", () => {
    const tip = "docs/handoffs/session-checkpoint-2026-12-12-tor-verified-retained-status.md";
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(tip)).toContain("retained Pass");
    expect(readText(tip)).toContain("TOR_VERIFIED_PASS_RETAINED");
    expect(readText(tip)).toContain("Tor Verified pass");

    expect(TVRS).toBe(true);
    expect(TOR_VERIFIED_PASS_RETAINED).toBe(true);
    expect(TOR_VERIFIED_PASS_INVENT).toBe(false);
    expect(TVRS_RLY1_AS_PASS).toBe(false);
    expect(TVRS_ASK_ENV).toBe(false);
    expect(TVRS_RESOAK).toBe(false);
    expect(TVRS_MOAT).toBe(false);
    expect(TVRS_TB_PARITY).toBe(false);
    expect(TVRS_GA_CLAIMABLE).toBe(false);
    expect(TVRS_MAIN_SHELL_DUMP).toBe(false);
    expect(TVRS_NAMED_ASK).toBe("Tor Verified pass");
    expect(TVRS_PROOF_GATE).toBe("verify:tvrs");
    expect(TVRS_STAMP).toBe("tvrs");

    expect(TOR_VERIFIED_PASS_CLAIMABLE_STAMP).toBe(true);
    expect(TOR_VERIFIED_PASS_CLAIMABLE).toBe(true);
    expect(TOR_VERIFIED_PASS_CLAIM_MOAT).toBe(false);
    expect(TOR_VERIFIED_PASS_CLAIM_TB_PARITY).toBe(false);
    expect(RELAYS_EYES_POLISH_WAVE1_TOR_VERIFIED).toBe(false);

    const readiness = evaluateTorT5VerifiedReadiness(CURRENT_T5_PACKAGED_ABC_EVIDENCE);
    expect(readiness.torVerifiedClaimable).toBe(true);
    expect(readiness.classification).toBe("Pass");

    for (const retained of TVRS_RETAINED_TIPS) {
      expect(existsSync(join(REPO_ROOT, retained))).toBe(true);
    }
    expect(readText(TVRS_RETAINED_TIPS[0])).toContain("torVerifiedClaimable");
    expect(readText(TVRS_RETAINED_TIPS[0])).toMatch(/Pass/);
    expect([...TVRS_SURFACES]).toEqual([
      "tor-verified-retained-status",
      "TOR_VERIFIED_PASS_RETAINED",
      "torVerifiedClaimable",
      "TorPreferencePanel",
    ]);
  });
});
