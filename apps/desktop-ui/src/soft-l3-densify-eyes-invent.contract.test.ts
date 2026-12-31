/**
 * SL3DEI — invent Soft L3 from densify eyes · invent refused · retained Pass unchanged.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  SL3DEI,
  SL3DEI_ASK_ENV,
  SL3DEI_GA_CLAIMABLE,
  SL3DEI_MAIN_SHELL_DUMP,
  SL3DEI_NAMED_ASK,
  SL3DEI_PACKAGED_L4_INVENT,
  SL3DEI_PROOF_GATE,
  SL3DEI_RESOAK,
  SL3DEI_RETAINED_TIPS,
  SL3DEI_SOFT_L3_PASS_INVENT,
  SL3DEI_STAMP,
  SL3DEI_SURFACES,
  SOFT_L3_DENSIFY_EYES_INVENT,
} from "./soft-l3-densify-eyes-invent";
import { SOFT_L3_PASS_INVENT } from "./soft-l3-pass-invent";
import { DENSIFY_INVENT_SOFT_L3_PASS_INVENT } from "./densify-invent-soft-l3-wave1";
import { DENSIFY_STRANGER_DOORS_PASS_INVENT } from "./densify-stranger-doors-pass-invent";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("SL3DEI · invent Soft L3 from densify eyes · invent refused", () => {
  it("pins invent false · Soft L3 Pass retained · no ENV/re-soak", () => {
    const tip =
      "docs/handoffs/session-checkpoint-2026-12-15-soft-l3-densify-eyes-invent.md";
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(tip)).toContain("Soft L3 invent refused");
    expect(readText(tip)).toContain("SOFT_L3_DENSIFY_EYES_INVENT");
    expect(readText(tip)).toContain("Pass retained");

    expect(SL3DEI).toBe(true);
    expect(SOFT_L3_DENSIFY_EYES_INVENT).toBe(false);
    expect(SL3DEI_SOFT_L3_PASS_INVENT).toBe(false);
    expect(SL3DEI_ASK_ENV).toBe(false);
    expect(SL3DEI_RESOAK).toBe(false);
    expect(SL3DEI_GA_CLAIMABLE).toBe(false);
    expect(SL3DEI_MAIN_SHELL_DUMP).toBe(false);
    expect(SL3DEI_PACKAGED_L4_INVENT).toBe(false);
    expect(SL3DEI_NAMED_ASK).toBe("invent Soft L3 from densify eyes");
    expect(SL3DEI_PROOF_GATE).toBe("verify:sl3dei");
    expect(SL3DEI_STAMP).toBe("sl3dei");
    expect(SOFT_L3_PASS_INVENT).toBe(false);
    expect(DENSIFY_INVENT_SOFT_L3_PASS_INVENT).toBe(false);
    expect(DENSIFY_STRANGER_DOORS_PASS_INVENT).toBe(false);

    for (const retained of SL3DEI_RETAINED_TIPS) {
      expect(existsSync(join(REPO_ROOT, retained))).toBe(true);
    }
    expect(readText(SL3DEI_RETAINED_TIPS[2])).toContain("remountClaimable");
    expect(SL3DEI_SURFACES).toContain("SOFT_L3_DENSIFY_EYES_INVENT");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:sl3dei");
  });
});
