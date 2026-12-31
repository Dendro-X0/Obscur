/**
 * MRS1 — Moat named ask · claimable retained · Pass invent refused.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { TOR_VERIFIED_MOAT_PASS_CLAIMABLE } from "./tor-verified-tip-stranger-primary";
import { TOR_VERIFIED_PASS_CLAIM_MOAT } from "./tor-verified-pass-claim";
import { TVRS_MOAT } from "./tor-verified-retained-status";
import { MOAT_CLAIMABLE } from "./tor/tor-moat-honesty";
import {
  MOAT_CLAIMABLE_RETAINED,
  MOAT_PASS_CLAIMABLE,
  MOAT_PASS_INVENT,
  MRS1,
  MRS1_ASK_ENV,
  MRS1_CAPTCHA,
  MRS1_GA_CLAIMABLE,
  MRS1_MAIN_SHELL_DUMP,
  MRS1_NAMED_ASK,
  MRS1_PROOF_GATE,
  MRS1_RESOAK,
  MRS1_RETAINED_TIPS,
  MRS1_STAMP,
  MRS1_SURFACES,
  MRS1_TB_PARITY,
  MRS1_TOR_VERIFIED_INVENT,
} from "./moat-retained-status";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("MRS1 · Moat claimable retained · Pass invent refused", () => {
  it("pins claimable true · Moat Pass false · Tor Verified invent false · no ENV/re-soak", () => {
    const tip = "docs/handoffs/session-checkpoint-2026-12-12-moat-retained-status.md";
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(tip)).toContain("MOAT_CLAIMABLE_RETAINED");
    expect(readText(tip)).toContain("MOAT_PASS_INVENT");
    expect(readText(tip)).toContain("Moat Pass");
    expect(readText(tip)).toMatch(/Pass invent refused|≠ Moat Pass/i);

    expect(MRS1).toBe(true);
    expect(MOAT_CLAIMABLE).toBe(true);
    expect(MOAT_CLAIMABLE_RETAINED).toBe(true);
    expect(MOAT_PASS_INVENT).toBe(false);
    expect(MOAT_PASS_CLAIMABLE).toBe(false);
    expect(MRS1_CAPTCHA).toBe(false);
    expect(MRS1_TB_PARITY).toBe(false);
    expect(MRS1_TOR_VERIFIED_INVENT).toBe(false);
    expect(MRS1_ASK_ENV).toBe(false);
    expect(MRS1_RESOAK).toBe(false);
    expect(MRS1_GA_CLAIMABLE).toBe(false);
    expect(MRS1_MAIN_SHELL_DUMP).toBe(false);
    expect(MRS1_NAMED_ASK).toBe("Moat");
    expect(MRS1_PROOF_GATE).toBe("verify:mrs1");
    expect(MRS1_STAMP).toBe("mrs1");

    expect(TOR_VERIFIED_MOAT_PASS_CLAIMABLE).toBe(false);
    expect(TOR_VERIFIED_PASS_CLAIM_MOAT).toBe(false);
    expect(TVRS_MOAT).toBe(false);

    for (const retained of MRS1_RETAINED_TIPS) {
      expect(existsSync(join(REPO_ROOT, retained))).toBe(true);
    }
    expect(readText(MRS1_RETAINED_TIPS[0])).toContain("MOAT_CLAIMABLE");
    expect(readText(MRS1_RETAINED_TIPS[0])).toMatch(/≠ Moat Pass|Moat Pass/);
    expect([...MRS1_SURFACES]).toEqual([
      "moat-retained-status",
      "MOAT_CLAIMABLE",
      "MOAT_PASS_INVENT",
      "TorPreferencePanel",
    ]);
  });
});
