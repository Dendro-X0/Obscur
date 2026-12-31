/**
 * AVP1c — live dual-profile soak green · Pass · AV_CLAIMABLE true · umbrella stamped.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { AV_CLAIMABLE, AVP1A_OBSERVED, classifyAvp1Readiness } from "./av-pass";
import {
  AVP1C,
  AVP1C_ASK_ENV,
  AVP1C_AV_CLAIMABLE,
  AVP1C_BLOCK_REASON,
  AVP1C_LIVE_SOAK_GREEN,
  AVP1C_NAMED_ASK,
  AVP1C_OBSERVED,
  AVP1C_PASS_INVENT,
  AVP1C_PROCEDURE,
  AVP1C_PROOF_GATE,
  AVP1C_RESOAK_GA5B,
  AVP1C_STAMP,
  classifyAvp1cLiveSoakReadiness,
} from "./avp1c-live-soak";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("AVP1c · live soak green · Pass · claimable true", () => {
  it("stamps avp1c · observed Pass · umbrella claimable", () => {
    expect(AVP1C).toBe(true);
    expect(AVP1C_STAMP).toBe("avp1c");
    expect(AVP1C_PROOF_GATE).toBe("verify:avp1c");
    expect(AVP1C_NAMED_ASK).toBe("AVP1c live soak");
    expect(AVP1C_LIVE_SOAK_GREEN).toBe(true);
    expect(AVP1C_AV_CLAIMABLE).toBe(true);
    expect(AVP1C_PASS_INVENT).toBe(false);
    expect(AVP1C_ASK_ENV).toBe(false);
    expect(AVP1C_RESOAK_GA5B).toBe(false);
    expect(AVP1C_BLOCK_REASON).toBe("none");
    expect(AV_CLAIMABLE).toBe(true);

    const observed = classifyAvp1cLiveSoakReadiness(AVP1C_OBSERVED);
    expect(observed.classification).toBe("Pass");
    expect(observed.blockReason).toBe("none");
    expect(observed.avClaimable).toBe(true);
    expect(observed.dualProfileSessionReady).toBe(true);
    expect(observed.connectedAvGe15s).toBe(true);

    const umbrella = classifyAvp1Readiness(AVP1A_OBSERVED);
    expect(umbrella.classification).toBe("Pass");
    expect(umbrella.blockReason).toBe("none");
    expect(umbrella.avClaimable).toBe(true);
  });

  it("pins tip · procedure · design · claimable true", () => {
    expect(existsSync(join(REPO_ROOT, AVP1C_PROCEDURE))).toBe(true);
    const tip = "docs/handoffs/session-checkpoint-2026-12-12-avp1c-live-soak.md";
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(tip)).toContain("Pass");
    expect(readText(tip)).toContain("AV_CLAIMABLE");
    expect(readText(tip)).toContain("true");
    expect(readText(tip)).toContain("≠ ask ENV");
    expect(readText(tip)).toContain("Connected");

    const design = readText("specs/backend/av-pass-design-2026-12.md");
    expect(design).toContain("AVP1c");
  });
});
