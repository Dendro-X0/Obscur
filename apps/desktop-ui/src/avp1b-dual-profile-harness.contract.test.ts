/**
 * AVP1b — dual-profile AV soak harness L1 · live soak unpaid · AV_CLAIMABLE false.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { AV_CLAIMABLE, AVP1A_OBSERVED, classifyAvp1Readiness } from "./av-pass";
import {
  AVP1B,
  AVP1B_ASK_ENV,
  AVP1B_AV_CLAIMABLE,
  AVP1B_HARNESS_LANDED,
  AVP1B_LIVE_SOAK_READY,
  AVP1B_PASS_INVENT,
  AVP1B_PROCEDURE,
  AVP1B_PROOF_GATE,
  AVP1B_RESOAK,
  AVP1B_SOAK_CHECKLIST,
  AVP1B_STAMP,
  classifyAvp1bHarnessReadiness,
} from "./avp1b-dual-profile-harness";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("AVP1b · dual-profile harness L1 · soak unpaid", () => {
  it("stamps avp1b · harness landed · live soak false · invent false", () => {
    expect(AVP1B).toBe(true);
    expect(AVP1B_STAMP).toBe("avp1b");
    expect(AVP1B_HARNESS_LANDED).toBe(true);
    expect(AVP1B_LIVE_SOAK_READY).toBe(false);
    expect(AVP1B_AV_CLAIMABLE).toBe(false);
    expect(AVP1B_PASS_INVENT).toBe(false);
    expect(AVP1B_ASK_ENV).toBe(false);
    expect(AVP1B_RESOAK).toBe(false);
    expect(AVP1B_PROOF_GATE).toBe("verify:avp1b");
    expect(AVP1B_SOAK_CHECKLIST.length).toBeGreaterThanOrEqual(6);
    expect(AVP1B_SOAK_CHECKLIST).toContain("connected_av_ge_15s");

    const harness = classifyAvp1bHarnessReadiness();
    expect(harness.harnessLanded).toBe(true);
    expect(harness.liveSoakReady).toBe(false);
    expect(harness.avClaimable).toBe(false);

    const umbrella = classifyAvp1Readiness(AVP1A_OBSERVED);
    expect(umbrella.classification).toBe("Pass");
    expect(umbrella.blockReason).toBe("none");
    expect(umbrella.avClaimable).toBe(true);
    expect(AV_CLAIMABLE).toBe(true);
  });

  it("pins M1-L3 procedure · tip · design AVP1b", () => {
    expect(existsSync(join(REPO_ROOT, AVP1B_PROCEDURE))).toBe(true);
    expect(readText(AVP1B_PROCEDURE)).toContain("≥ 15");

    const tip = "docs/handoffs/session-checkpoint-2026-12-12-ww1-wire-scaffold.md";
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(tip)).toContain("avp1b");
    expect(readText(tip)).toContain("AV_CLAIMABLE");

    const design = readText("specs/backend/av-pass-design-2026-12.md");
    expect(design).toContain("AVP1b");
  });
});
