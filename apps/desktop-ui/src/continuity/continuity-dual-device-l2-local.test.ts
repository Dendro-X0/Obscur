import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { continuityDualDeviceL2Met } from "./continuity-dual-device-l2";
import { runContinuityDualDeviceL2Local } from "./continuity-dual-device-l2-local";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../../..");
/** Default L2 latest — Continuity Pass claimable false (no invent). */
const OUT_JSON = join(REPO_ROOT, "docs/handoffs/r6c-continuity-dual-device-l2-local-latest.json");
const OUT_MD = join(REPO_ROOT, "docs/handoffs/r6c-continuity-dual-device-l2-local-latest.md");
/** Named-ask Continuity Pass path — separate artifact · ≠ overwrite L2-only latest. */
const OUT_NAMED_ASK_JSON = join(
  REPO_ROOT,
  "docs/handoffs/r6c-continuity-dual-device-l2-named-ask-latest.json",
);
const OUT_NAMED_ASK_MD = join(
  REPO_ROOT,
  "docs/handoffs/r6c-continuity-dual-device-l2-named-ask-latest.md",
);

describe("R6c local dual-device Continuity L2", () => {
  it("restores via file + M4 transfer across wiped profiles", async () => {
    const prev = process.env.OBSCUR_CONTINUITY_PASS_NAMED_ASK;
    delete process.env.OBSCUR_CONTINUITY_PASS_NAMED_ASK;
    try {
      const result = await runContinuityDualDeviceL2Local();
      expect(result.ok).toBe(true);
      expect(result.dualDeviceL2Pass).toBe(true);
      expect(result.continuityPassClaimable).toBe(false);
      expect(result.matrix.deviceBImportFile).toBe(true);
      expect(result.matrix.deviceCAcceptTransfer).toBe(true);

      const artifact = {
        capturedAt: new Date().toISOString(),
        verdict: result.dualDeviceL2Pass ? "Pass" : "Fail",
        dualDeviceL2Pass: result.dualDeviceL2Pass,
        continuityPassClaimable: result.continuityPassClaimable,
        carriers: ["file", "m4_transfer"],
        matrix: result.matrix,
        publicKeyHexHint: result.publicKeyHex.slice(0, 16),
        reason: result.reason,
        nonClaims: [
          "Continuity Pass",
          "Soft L3 contact Pass",
          "Tor Verified",
          "Matrix promote",
          "live multi-device delta sync",
          "private-home carrier (operator URL)",
        ],
      };
      expect(continuityDualDeviceL2Met(artifact)).toBe(true);

      mkdirSync(dirname(OUT_JSON), { recursive: true });
      writeFileSync(OUT_JSON, `${JSON.stringify(artifact, null, 2)}\n`, "utf8");
      writeFileSync(
        OUT_MD,
        [
          "# R6c Continuity dual-device L2 (local file + M4)",
          "",
          `- Captured: ${artifact.capturedAt}`,
          `- Verdict: **${artifact.verdict}**`,
          `- dualDeviceL2Pass: ${artifact.dualDeviceL2Pass}`,
          `- Continuity Pass claimable: ${artifact.continuityPassClaimable}`,
          `- Reason: ${artifact.reason}`,
          "",
          "## Matrix",
          "",
          ...Object.entries(artifact.matrix).map(([k, v]) => `- ${k}: ${v}`),
          "",
          "## Carriers",
          "",
          "- file",
          "- m4_transfer",
          "",
          "## Non-claims",
          "",
          ...artifact.nonClaims.map((c) => `- ${c}`),
          "",
        ].join("\n"),
        "utf8",
      );
    } finally {
      if (prev === undefined) {
        delete process.env.OBSCUR_CONTINUITY_PASS_NAMED_ASK;
      } else {
        process.env.OBSCUR_CONTINUITY_PASS_NAMED_ASK = prev;
      }
    }
  }, 120_000);

  it("named Continuity Pass ask flips continuityPassClaimable after L2 Pass", async () => {
    const prev = process.env.OBSCUR_CONTINUITY_PASS_NAMED_ASK;
    process.env.OBSCUR_CONTINUITY_PASS_NAMED_ASK = "1";
    try {
      const result = await runContinuityDualDeviceL2Local();
      expect(result.ok).toBe(true);
      expect(result.dualDeviceL2Pass).toBe(true);
      expect(result.continuityPassClaimable).toBe(true);

      const artifact = {
        capturedAt: new Date().toISOString(),
        verdict: "Pass" as const,
        dualDeviceL2Pass: true,
        continuityPassClaimable: true,
        continuityPassNamedAsk: true,
        carriers: ["file", "m4_transfer"],
        matrix: result.matrix,
        publicKeyHexHint: result.publicKeyHex.slice(0, 16),
        reason: result.reason,
        nonClaims: [
          "Soft L3 contact Pass",
          "Tor Verified",
          "Matrix promote",
          "live multi-device delta sync",
          "private-home carrier (operator URL)",
        ],
      };
      mkdirSync(dirname(OUT_NAMED_ASK_JSON), { recursive: true });
      writeFileSync(OUT_NAMED_ASK_JSON, `${JSON.stringify(artifact, null, 2)}\n`, "utf8");
      writeFileSync(
        OUT_NAMED_ASK_MD,
        [
          "# R6c Continuity dual-device L2 — named Continuity Pass ask",
          "",
          `- Captured: ${artifact.capturedAt}`,
          `- Verdict: **${artifact.verdict}**`,
          `- dualDeviceL2Pass: true`,
          `- Continuity Pass claimable: true`,
          `- Continuity Pass named ask: true`,
          `- Reason: ${artifact.reason}`,
          "",
          "## Claim",
          "",
          "Continuity Pass **Pass** only under `OBSCUR_CONTINUITY_PASS_NAMED_ASK=1` · does not overwrite L2-only latest.",
          "",
          "## Non-claims",
          "",
          ...artifact.nonClaims.map((c) => `- ${c}`),
          "",
        ].join("\n"),
        "utf8",
      );
    } finally {
      if (prev === undefined) {
        delete process.env.OBSCUR_CONTINUITY_PASS_NAMED_ASK;
      } else {
        process.env.OBSCUR_CONTINUITY_PASS_NAMED_ASK = prev;
      }
    }
  }, 120_000);
});
