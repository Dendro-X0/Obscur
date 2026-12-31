/**
 * K98 / #2756 — Thin-wrap residual phase close Landed.
 * Tor Verified not claimed · residual-zero not claimed · micro tips forbidden.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  K98_BACKEND_COMPLETE_CLAIMABLE,
  K98_CLOSED_WAVE_TIP_IDS,
  K98_FROM_K97_NEXT,
  K98_L_PHASE_LAW,
  K98_NEXT_PHASE_IDS,
  K98_NEXT_TIP_ID,
  K98_PARKED_OUT_OF_BAND,
  K98_SINGLE_MODULE_K_TIPS_FORBIDDEN,
  K98_THIN_WRAP_MICRO_WAVE_CLOSED,
  K98_THIN_WRAP_RESIDUAL_PHASE_CLOSE_TIP,
} from "./k98-thin-wrap-residual-phase-close";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");

describe("K98 thin-wrap residual phase close", () => {
  it("pins design · wave closed · L-PHASE · NEXT NAMED-ASK · Tor refuse", () => {
    const design = readFileSync(
      join(REPO_ROOT, "specs/backend/k98-thin-wrap-residual-phase-close-design-2026-11.md"),
      "utf8",
    );
    expect(design).toContain("K98");
    expect(design).toContain("L-PHASE");
    expect(design).toContain("PHASE-PRODUCT-DEPTH");
    expect(design).toContain("NAMED-ASK");
    expect(design).toContain("K91–K97");
    expect(design).not.toMatch(/Tor Verified\s*\*\*Pass\*\*/);
    expect(design).not.toMatch(/residual-zero\s*\*\*true\*\*/);

    const accel = readFileSync(
      join(REPO_ROOT, "specs/backend/acceleration-rust-first-ui-donor-design-2026-11.md"),
      "utf8",
    );
    expect(accel).toContain("L-BATCH");
    expect(accel).toContain("K91–K97");

    expect(K98_THIN_WRAP_RESIDUAL_PHASE_CLOSE_TIP).toBe(true);
    expect(K98_THIN_WRAP_MICRO_WAVE_CLOSED).toBe(true);
    expect(K98_SINGLE_MODULE_K_TIPS_FORBIDDEN).toBe(true);
    expect(K98_L_PHASE_LAW).toBe(true);
    expect(K98_BACKEND_COMPLETE_CLAIMABLE).toBe(true);
    expect(K98_FROM_K97_NEXT).toBe("K98");
    expect([...K98_CLOSED_WAVE_TIP_IDS]).toEqual([
      "K91",
      "K92",
      "K93",
      "K94",
      "K95",
      "K96",
      "K97",
    ]);
    expect([...K98_NEXT_PHASE_IDS]).toEqual([
      "PHASE-PRODUCT-DEPTH",
      "PHASE-KERNEL-PLANE",
      "PHASE-PARKED",
    ]);
    expect(K98_NEXT_TIP_ID).toBe("NAMED-ASK");
    expect(K98_PARKED_OUT_OF_BAND).toContain("Tor Verified");
  });
});
