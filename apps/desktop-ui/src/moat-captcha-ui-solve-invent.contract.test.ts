/**
 * CAPUI — CAPTCHA UI/solve invent fence · invent refused.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  BRIDGEDB_CLIENT_INVENT,
  CAP1,
  CAPTCHA_CLAIMABLE,
  CAPTCHA_INVENT,
} from "./moat-captcha-invent";
import { MOAT_CLAIMABLE_RETAINED, MOAT_PASS_INVENT } from "./moat-retained-status";
import {
  CAPTCHA_SOLVE_INVENT,
  CAPTCHA_UI_INVENT,
  CAPUI,
  CAPUI_ASK_ENV,
  CAPUI_BRIDGEDB_INVENT,
  CAPUI_GA_CLAIMABLE,
  CAPUI_MAIN_SHELL_DUMP,
  CAPUI_MOAT_PASS_INVENT,
  CAPUI_NAMED_ASK,
  CAPUI_PASS_INVENT,
  CAPUI_PROOF_GATE,
  CAPUI_RESOAK,
  CAPUI_RETAINED_TIPS,
  CAPUI_STAMP,
  CAPUI_SURFACES,
  CAPUI_TB_PARITY,
  CAPUI_TOR_VERIFIED_INVENT,
} from "./moat-captcha-ui-solve-invent";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("CAPUI · CAPTCHA UI/solve invent refused", () => {
  it("pins UI/solve invent false · CAP1 retained · no ENV/re-soak", () => {
    const tip = "docs/handoffs/session-checkpoint-2026-12-12-moat-captcha-ui-solve-invent.md";
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(tip)).toContain("CAPTCHA_UI_INVENT");
    expect(readText(tip)).toContain("CAPTCHA_SOLVE_INVENT");
    expect(readText(tip)).toMatch(/invent refused|UI\/solve/i);

    expect(CAPUI).toBe(true);
    expect(CAPTCHA_UI_INVENT).toBe(false);
    expect(CAPTCHA_SOLVE_INVENT).toBe(false);
    expect(CAPUI_PASS_INVENT).toBe(false);
    expect(CAPUI_BRIDGEDB_INVENT).toBe(false);
    expect(CAPUI_MOAT_PASS_INVENT).toBe(false);
    expect(CAPUI_TB_PARITY).toBe(false);
    expect(CAPUI_TOR_VERIFIED_INVENT).toBe(false);
    expect(CAPUI_ASK_ENV).toBe(false);
    expect(CAPUI_RESOAK).toBe(false);
    expect(CAPUI_GA_CLAIMABLE).toBe(false);
    expect(CAPUI_MAIN_SHELL_DUMP).toBe(false);
    expect(CAPUI_NAMED_ASK).toBe("CAPTCHA UI/solve");
    expect(CAPUI_PROOF_GATE).toBe("verify:capui");
    expect(CAPUI_STAMP).toBe("capui");

    expect(CAP1).toBe(true);
    expect(CAPTCHA_INVENT).toBe(false);
    expect(CAPTCHA_CLAIMABLE).toBe(false);
    expect(BRIDGEDB_CLIENT_INVENT).toBe(false);
    expect(MOAT_CLAIMABLE_RETAINED).toBe(true);
    expect(MOAT_PASS_INVENT).toBe(false);

    const client = readText("apps/desktop-ui/src/tor/tor-moat-rdsys-client.ts");
    expect(client).not.toMatch(/solveChallenge|captchaAnswer|submitCaptcha/i);

    for (const retained of CAPUI_RETAINED_TIPS) {
      expect(existsSync(join(REPO_ROOT, retained))).toBe(true);
    }
    expect(readText(CAPUI_RETAINED_TIPS[0])).toContain("CAPTCHA_INVENT");
    expect([...CAPUI_SURFACES]).toEqual([
      "moat-captcha-ui-solve-invent",
      "CAPTCHA_UI_INVENT",
      "CAPTCHA_SOLVE_INVENT",
      "CAPTCHA_INVENT",
    ]);
  });
});
