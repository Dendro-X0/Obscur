/**
 * BDB1 — BridgeDB named ask · invent refused · CANCELLED retained.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  BRIDGEDB_CLIENT_INVENT,
  CAP1,
  CAPTCHA_INVENT,
} from "./moat-captcha-invent";
import {
  CAPTCHA_SOLVE_INVENT,
  CAPTCHA_UI_INVENT,
  CAPUI,
} from "./moat-captcha-ui-solve-invent";
import { MOAT_CLAIMABLE_RETAINED, MOAT_PASS_INVENT } from "./moat-retained-status";
import { describeMoatGuideHonesty } from "./tor/tor-moat-honesty";
import {
  BDB1,
  BDB1_ASK_ENV,
  BDB1_CAPTCHA_SOLVE_INVENT,
  BDB1_CAPTCHA_UI_INVENT,
  BDB1_GA_CLAIMABLE,
  BDB1_MAIN_SHELL_DUMP,
  BDB1_MOAT_PASS_INVENT,
  BDB1_NAMED_ASK,
  BDB1_PROOF_GATE,
  BDB1_RESOAK,
  BDB1_RETAINED_TIPS,
  BDB1_STAMP,
  BDB1_SURFACES,
  BDB1_TB_PARITY,
  BDB1_TOR_VERIFIED_INVENT,
  BRIDGEDB_CANCELLED_RETAINED,
  BRIDGEDB_CLAIMABLE,
  BRIDGEDB_INVENT,
} from "./moat-bridgedb-invent";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("BDB1 · BridgeDB invent refused · CANCELLED retained", () => {
  it("pins BridgeDB invent false · CAP1/CAPUI retained · no ENV/re-soak", () => {
    const tip = "docs/handoffs/session-checkpoint-2026-12-12-moat-bridgedb-invent.md";
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(tip)).toContain("BRIDGEDB_INVENT");
    expect(readText(tip)).toContain("BRIDGEDB_CANCELLED_RETAINED");
    expect(readText(tip)).toMatch(/CANCELLED|invent refused/i);

    expect(BDB1).toBe(true);
    expect(BRIDGEDB_INVENT).toBe(false);
    expect(BRIDGEDB_CLAIMABLE).toBe(false);
    expect(BRIDGEDB_CANCELLED_RETAINED).toBe(true);
    expect(BDB1_CAPTCHA_UI_INVENT).toBe(false);
    expect(BDB1_CAPTCHA_SOLVE_INVENT).toBe(false);
    expect(BDB1_MOAT_PASS_INVENT).toBe(false);
    expect(BDB1_TB_PARITY).toBe(false);
    expect(BDB1_TOR_VERIFIED_INVENT).toBe(false);
    expect(BDB1_ASK_ENV).toBe(false);
    expect(BDB1_RESOAK).toBe(false);
    expect(BDB1_GA_CLAIMABLE).toBe(false);
    expect(BDB1_MAIN_SHELL_DUMP).toBe(false);
    expect(BDB1_NAMED_ASK).toBe("BridgeDB");
    expect(BDB1_PROOF_GATE).toBe("verify:bdb1");
    expect(BDB1_STAMP).toBe("bdb1");

    expect(CAP1).toBe(true);
    expect(CAPTCHA_INVENT).toBe(false);
    expect(BRIDGEDB_CLIENT_INVENT).toBe(false);
    expect(CAPUI).toBe(true);
    expect(CAPTCHA_UI_INVENT).toBe(false);
    expect(CAPTCHA_SOLVE_INVENT).toBe(false);
    expect(MOAT_CLAIMABLE_RETAINED).toBe(true);
    expect(MOAT_PASS_INVENT).toBe(false);
    expect(describeMoatGuideHonesty()).toContain("no BridgeDB invent");

    for (const retained of BDB1_RETAINED_TIPS) {
      expect(existsSync(join(REPO_ROOT, retained))).toBe(true);
    }
    expect(readText(BDB1_RETAINED_TIPS[3])).toMatch(/BridgeDB.*retired|CANCELLED/i);
    expect([...BDB1_SURFACES]).toEqual([
      "moat-bridgedb-invent",
      "BRIDGEDB_INVENT",
      "BRIDGEDB_CANCELLED_RETAINED",
      "MOAT_CLAIMABLE",
    ]);
  });
});
