/**
 * SL3PI — Soft L3 Pass invent named ask · invent refused · retained Pass unchanged.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  DENSIFY_INVENT_SOFT_L3_PASS_INVENT,
  DENSIFY_INVENT_SOFT_L3_SOFT_L3_INVENT,
} from "./densify-invent-soft-l3-wave1";
import {
  SL3PI,
  SL3PI_ASK_ENV,
  SL3PI_DIS1_AS_PASS,
  SL3PI_GA_CLAIMABLE,
  SL3PI_MAIN_SHELL_DUMP,
  SL3PI_NAMED_ASK,
  SL3PI_PROOF_GATE,
  SL3PI_RESOAK,
  SL3PI_RETAINED_TIPS,
  SL3PI_STAMP,
  SL3PI_SURFACES,
  SOFT_L3_PASS_INVENT,
} from "./soft-l3-pass-invent";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("SL3PI · Soft L3 Pass invent · invent refused", () => {
  it("pins invent false · retained tips · DIS1 ≠ Pass · no ENV/re-soak", () => {
    const tip = "docs/handoffs/session-checkpoint-2026-12-11-soft-l3-pass-invent.md";
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(tip)).toContain("Pass invent refused");
    expect(readText(tip)).toContain("SOFT_L3_PASS_INVENT");

    expect(SL3PI).toBe(true);
    expect(SOFT_L3_PASS_INVENT).toBe(false);
    expect(SL3PI_DIS1_AS_PASS).toBe(false);
    expect(SL3PI_ASK_ENV).toBe(false);
    expect(SL3PI_RESOAK).toBe(false);
    expect(SL3PI_GA_CLAIMABLE).toBe(false);
    expect(SL3PI_MAIN_SHELL_DUMP).toBe(false);
    expect(SL3PI_NAMED_ASK).toBe("Soft L3 Pass invent");
    expect(SL3PI_PROOF_GATE).toBe("verify:sl3pi");
    expect(SL3PI_STAMP).toBe("sl3pi");
    expect(DENSIFY_INVENT_SOFT_L3_PASS_INVENT).toBe(false);
    expect(DENSIFY_INVENT_SOFT_L3_SOFT_L3_INVENT).toBe(false);

    for (const retained of SL3PI_RETAINED_TIPS) {
      expect(existsSync(join(REPO_ROOT, retained))).toBe(true);
    }
    expect(readText(SL3PI_RETAINED_TIPS[0])).toMatch(/Pass|softL3FixedClaimable/);
    expect(readText(SL3PI_RETAINED_TIPS[2])).toContain("remountClaimable");
    expect([...SL3PI_SURFACES]).toEqual([
      "soft-l3-pass-invent",
      "SOFT_L3_PASS_INVENT",
      "dis1",
      "softL3FixedClaimable",
    ]);

    const retainedPin = readText(
      "docs/handoffs/r9c-soft-l3-dual-device-l2-soak-pass-retained.json",
    );
    expect(retainedPin).toContain('"softL3FixedClaimable": true');
    expect(retainedPin).toContain('"retainedPassPin": true');
  });
});
