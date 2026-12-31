/**
 * TPD1PI — invent from TPD1 named ask · invent refused · TPD1 densify ≠ Pass · retained unchanged.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  TYPING_PRESENCE_DELIVERY_POLISH_WAVE1_DELIVERY_SYNC_PASS,
  TYPING_PRESENCE_DELIVERY_POLISH_WAVE1_PASS_INVENT,
  TYPING_PRESENCE_DELIVERY_POLISH_WAVE1_PRESENCE_SYNC_PASS,
  TYPING_PRESENCE_DELIVERY_POLISH_WAVE1_STAMP,
  TYPING_PRESENCE_DELIVERY_POLISH_WAVE1_TYPING_SYNC_PASS,
} from "./typing-presence-delivery-polish-wave1";
import {
  TPS1_TPD1_AS_PASS,
  TYPING_PRESENCE_DELIVERY_SYNC_CLAIMABLE,
} from "./tpd-sync-pass";
import {
  TPD1_PASS_INVENT,
  TPD1PI,
  TPD1PI_ASK_ENV,
  TPD1PI_DELIVERY_SYNC_PASS,
  TPD1PI_GA_CLAIMABLE,
  TPD1PI_MAIN_SHELL_DUMP,
  TPD1PI_NAMED_ASK,
  TPD1PI_PRESENCE_SYNC_PASS,
  TPD1PI_PROOF_GATE,
  TPD1PI_RESOAK,
  TPD1PI_RETAINED_TIPS,
  TPD1PI_SOFT_L3_INVENT,
  TPD1PI_STAMP,
  TPD1PI_SURFACES,
  TPD1PI_TYPING_SYNC_PASS,
} from "./tpd1-pass-invent";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("TPD1PI · invent from TPD1 · invent refused", () => {
  it("pins invent false · TPD1 densify ≠ Pass · TPS1a retained · no ENV/re-soak", () => {
    const tip = "docs/handoffs/session-checkpoint-2026-12-12-tpd1-pass-invent.md";
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(tip)).toContain("Pass invent refused");
    expect(readText(tip)).toContain("TPD1_PASS_INVENT");
    expect(readText(tip)).toContain("invent from TPD1");

    expect(TPD1PI).toBe(true);
    expect(TPD1_PASS_INVENT).toBe(false);
    expect(TPD1PI_TYPING_SYNC_PASS).toBe(false);
    expect(TPD1PI_PRESENCE_SYNC_PASS).toBe(false);
    expect(TPD1PI_DELIVERY_SYNC_PASS).toBe(false);
    expect(TPD1PI_SOFT_L3_INVENT).toBe(false);
    expect(TPD1PI_ASK_ENV).toBe(false);
    expect(TPD1PI_RESOAK).toBe(false);
    expect(TPD1PI_GA_CLAIMABLE).toBe(false);
    expect(TPD1PI_MAIN_SHELL_DUMP).toBe(false);
    expect(TPD1PI_NAMED_ASK).toBe("invent from TPD1");
    expect(TPD1PI_PROOF_GATE).toBe("verify:tpd1pi");
    expect(TPD1PI_STAMP).toBe("tpd1pi");

    expect(TYPING_PRESENCE_DELIVERY_POLISH_WAVE1_STAMP).toBe("tpd1");
    expect(TYPING_PRESENCE_DELIVERY_POLISH_WAVE1_PASS_INVENT).toBe(false);
    expect(TYPING_PRESENCE_DELIVERY_POLISH_WAVE1_TYPING_SYNC_PASS).toBe(false);
    expect(TYPING_PRESENCE_DELIVERY_POLISH_WAVE1_PRESENCE_SYNC_PASS).toBe(false);
    expect(TYPING_PRESENCE_DELIVERY_POLISH_WAVE1_DELIVERY_SYNC_PASS).toBe(false);
    expect(TYPING_PRESENCE_DELIVERY_SYNC_CLAIMABLE).toBe(true);
    expect(TPS1_TPD1_AS_PASS).toBe(false);

    for (const retained of TPD1PI_RETAINED_TIPS) {
      expect(existsSync(join(REPO_ROOT, retained))).toBe(true);
    }
    expect(readText(TPD1PI_RETAINED_TIPS[0])).toContain("tpd1");
    expect(readText(TPD1PI_RETAINED_TIPS[1])).toContain("TYPING_PRESENCE_DELIVERY_SYNC_CLAIMABLE");
    expect(readText(TPD1PI_RETAINED_TIPS[2])).toMatch(/GA1d|typing/);
    expect([...TPD1PI_SURFACES]).toEqual([
      "tpd1-pass-invent",
      "TPD1_PASS_INVENT",
      "tpd1",
      "TYPING_PRESENCE_DELIVERY_SYNC_CLAIMABLE",
    ]);
  });
});
