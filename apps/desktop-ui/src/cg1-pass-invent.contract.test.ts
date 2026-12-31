/**
 * CG1PI — invent from CG1 named ask · invent refused · CG1 densify ≠ Pass · retained unchanged.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  AV_CLAIMABLE,
  AV_PASS_INVENT,
  AVP1_CG1_AS_PASS,
} from "./av-pass";
import {
  CONSENT_GATES_POLISH_WAVE1_AV_PASS,
  CONSENT_GATES_POLISH_WAVE1_PASS_INVENT,
  CONSENT_GATES_POLISH_WAVE1_STAMP,
} from "./consent-gates-polish-wave1";
import {
  CG1_PASS_INVENT,
  CG1PI,
  CG1PI_ASK_ENV,
  CG1PI_AV_PASS_INVENT,
  CG1PI_GA_CLAIMABLE,
  CG1PI_MAIN_SHELL_DUMP,
  CG1PI_NAMED_ASK,
  CG1PI_PROOF_GATE,
  CG1PI_RESOAK,
  CG1PI_RETAINED_TIPS,
  CG1PI_SFU_VIDEO_PASS,
  CG1PI_SOFT_L3_INVENT,
  CG1PI_STAMP,
  CG1PI_SURFACES,
} from "./cg1-pass-invent";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("CG1PI · invent from CG1 · invent refused", () => {
  it("pins invent false · CG1 densify ≠ Pass · AVP1/R5e retained · no ENV/re-soak", () => {
    const tip = "docs/handoffs/session-checkpoint-2026-12-12-cg1-pass-invent.md";
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(tip)).toContain("Pass invent refused");
    expect(readText(tip)).toContain("CG1_PASS_INVENT");
    expect(readText(tip)).toContain("invent from CG1");

    expect(CG1PI).toBe(true);
    expect(CG1_PASS_INVENT).toBe(false);
    expect(CG1PI_AV_PASS_INVENT).toBe(false);
    expect(CG1PI_SOFT_L3_INVENT).toBe(false);
    expect(CG1PI_SFU_VIDEO_PASS).toBe(false);
    expect(CG1PI_ASK_ENV).toBe(false);
    expect(CG1PI_RESOAK).toBe(false);
    expect(CG1PI_GA_CLAIMABLE).toBe(false);
    expect(CG1PI_MAIN_SHELL_DUMP).toBe(false);
    expect(CG1PI_NAMED_ASK).toBe("invent from CG1");
    expect(CG1PI_PROOF_GATE).toBe("verify:cg1pi");
    expect(CG1PI_STAMP).toBe("cg1pi");

    expect(CONSENT_GATES_POLISH_WAVE1_STAMP).toBe("cg1");
    expect(CONSENT_GATES_POLISH_WAVE1_PASS_INVENT).toBe(false);
    expect(CONSENT_GATES_POLISH_WAVE1_AV_PASS).toBe(false);
    expect(AV_PASS_INVENT).toBe(false);
    /** Umbrella may be stamped via AVP1c · CG1 densify still ≠ Pass source. */
    expect(AV_CLAIMABLE).toBe(true);
    expect(AVP1_CG1_AS_PASS).toBe(false);

    for (const retained of CG1PI_RETAINED_TIPS) {
      expect(existsSync(join(REPO_ROOT, retained))).toBe(true);
    }
    expect(readText(CG1PI_RETAINED_TIPS[0])).toContain("cg1");
    expect(readText(CG1PI_RETAINED_TIPS[1])).toContain("AV_CLAIMABLE");
    expect(readText(CG1PI_RETAINED_TIPS[2])).toMatch(/Pass|video usable/);
    expect([...CG1PI_SURFACES]).toEqual([
      "cg1-pass-invent",
      "CG1_PASS_INVENT",
      "cg1",
      "AV_CLAIMABLE",
    ]);
  });
});
