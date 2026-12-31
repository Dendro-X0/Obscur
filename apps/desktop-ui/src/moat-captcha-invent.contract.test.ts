/**
 * CAP1 — CAPTCHA named ask · invent refused · BridgeDB CANCELLED.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  MOAT_CLAIMABLE_RETAINED,
  MOAT_PASS_INVENT,
  MRS1_CAPTCHA,
} from "./moat-retained-status";
import { MOAT_CLAIMABLE, describeMoatGuideHonesty } from "./tor/tor-moat-honesty";
import {
  BRIDGEDB_CLIENT_INVENT,
  CAP1,
  CAP1_ASK_ENV,
  CAP1_GA_CLAIMABLE,
  CAP1_MAIN_SHELL_DUMP,
  CAP1_MOAT_PASS_INVENT,
  CAP1_NAMED_ASK,
  CAP1_PROOF_GATE,
  CAP1_RESOAK,
  CAP1_RETAINED_TIPS,
  CAP1_STAMP,
  CAP1_SURFACES,
  CAP1_TB_PARITY,
  CAP1_TOR_VERIFIED_INVENT,
  CAPTCHA_CLAIMABLE,
  CAPTCHA_INVENT,
} from "./moat-captcha-invent";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("CAP1 · CAPTCHA invent refused · BridgeDB CANCELLED", () => {
  it("pins invent false · Moat claimable retained · no CAPTCHA solve · no ENV/re-soak", () => {
    const tip = "docs/handoffs/session-checkpoint-2026-12-12-moat-captcha-invent.md";
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(tip)).toContain("CAPTCHA_INVENT");
    expect(readText(tip)).toContain("BRIDGEDB_CLIENT_INVENT");
    expect(readText(tip)).toMatch(/invent refused|CANCELLED/i);

    expect(CAP1).toBe(true);
    expect(CAPTCHA_INVENT).toBe(false);
    expect(CAPTCHA_CLAIMABLE).toBe(false);
    expect(BRIDGEDB_CLIENT_INVENT).toBe(false);
    expect(CAP1_MOAT_PASS_INVENT).toBe(false);
    expect(CAP1_TB_PARITY).toBe(false);
    expect(CAP1_TOR_VERIFIED_INVENT).toBe(false);
    expect(CAP1_ASK_ENV).toBe(false);
    expect(CAP1_RESOAK).toBe(false);
    expect(CAP1_GA_CLAIMABLE).toBe(false);
    expect(CAP1_MAIN_SHELL_DUMP).toBe(false);
    expect(CAP1_NAMED_ASK).toBe("CAPTCHA");
    expect(CAP1_PROOF_GATE).toBe("verify:cap1");
    expect(CAP1_STAMP).toBe("cap1");

    expect(MOAT_CLAIMABLE).toBe(true);
    expect(MOAT_CLAIMABLE_RETAINED).toBe(true);
    expect(MOAT_PASS_INVENT).toBe(false);
    expect(MRS1_CAPTCHA).toBe(false);
    expect(describeMoatGuideHonesty()).toContain("no CAPTCHA");
    expect(describeMoatGuideHonesty()).toContain("no BridgeDB invent");

    for (const retained of CAP1_RETAINED_TIPS) {
      expect(existsSync(join(REPO_ROOT, retained))).toBe(true);
    }
    expect(readText(CAP1_RETAINED_TIPS[1])).toMatch(/CAPTCHA|BridgeDB/);
    expect(readText(CAP1_RETAINED_TIPS[1])).toMatch(/CANCELLED|Do not invent/i);
    expect([...CAP1_SURFACES]).toEqual([
      "moat-captcha-invent",
      "CAPTCHA_INVENT",
      "BRIDGEDB_CLIENT_INVENT",
      "MOAT_CLAIMABLE",
    ]);
  });
});
