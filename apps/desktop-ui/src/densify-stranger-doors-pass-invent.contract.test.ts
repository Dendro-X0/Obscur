/**
 * DSDPI — invent Pass from densify stranger doors · invent refused · densify ≠ Pass.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  DENSIFY_STRANGER_DOORS_PASS_INVENT,
  DSDPI,
  DSDPI_ASK_ENV,
  DSDPI_GA_CLAIMABLE,
  DSDPI_MAIN_SHELL_DUMP,
  DSDPI_NAMED_ASK,
  DSDPI_PACKAGED_L4_INVENT,
  DSDPI_PROOF_GATE,
  DSDPI_REMOTE_SYNC_PASS_INVENT,
  DSDPI_RESOAK,
  DSDPI_RETAINED_TIPS,
  DSDPI_SOFT_L3_INVENT,
  DSDPI_STAMP,
  DSDPI_SURFACES,
} from "./densify-stranger-doors-pass-invent";
import {
  DCS5_DONOR_CUE_DENSITY_AUDIT_AESTHETIC_INVENT,
  DCS5_DONOR_CUE_DENSITY_AUDIT_PASS_INVENT,
} from "./dcs5-donor-cue-density-audit";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("DSDPI · invent Pass from densify stranger doors · invent refused", () => {
  it("pins invent false · densify ≠ Pass · DCS5 retained · no ENV/re-soak", () => {
    const tip =
      "docs/handoffs/session-checkpoint-2026-12-15-densify-stranger-doors-pass-invent.md";
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(tip)).toContain("Pass invent refused");
    expect(readText(tip)).toContain("DENSIFY_STRANGER_DOORS_PASS_INVENT");
    expect(readText(tip)).toContain("gaClaimable false");

    expect(DSDPI).toBe(true);
    expect(DENSIFY_STRANGER_DOORS_PASS_INVENT).toBe(false);
    expect(DSDPI_SOFT_L3_INVENT).toBe(false);
    expect(DSDPI_REMOTE_SYNC_PASS_INVENT).toBe(false);
    expect(DSDPI_GA_CLAIMABLE).toBe(false);
    expect(DSDPI_ASK_ENV).toBe(false);
    expect(DSDPI_RESOAK).toBe(false);
    expect(DSDPI_MAIN_SHELL_DUMP).toBe(false);
    expect(DSDPI_PACKAGED_L4_INVENT).toBe(false);
    expect(DSDPI_NAMED_ASK).toBe("invent Pass");
    expect(DSDPI_PROOF_GATE).toBe("verify:dsdpi");
    expect(DSDPI_STAMP).toBe("dsdpi");
    expect(DCS5_DONOR_CUE_DENSITY_AUDIT_PASS_INVENT).toBe(false);
    expect(DCS5_DONOR_CUE_DENSITY_AUDIT_AESTHETIC_INVENT).toBe(false);

    for (const retained of DSDPI_RETAINED_TIPS) {
      expect(existsSync(join(REPO_ROOT, retained))).toBe(true);
    }
    expect(DSDPI_SURFACES).toContain("DENSIFY_STRANGER_DOORS_PASS_INVENT");

    const pkg = readText("apps/desktop-ui/package.json");
    expect(pkg).toContain("verify:dsdpi");
  });
});
