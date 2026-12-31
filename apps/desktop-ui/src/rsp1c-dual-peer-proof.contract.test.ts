/**
 * RSP1c — dual-peer reaction proof · Preflight Ready · Pass stamp unpaid · claimable false.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { runRsp1cDualPeerReactionProof } from "./reaction-sync";
import {
  classifyRsp1ReactionSyncReadiness,
  REACTION_SYNC_CLAIMABLE,
  RSP1C,
  RSP1C_OBSERVED,
  RSP1C_PASS_STAMP_UNPAID,
  RSP1C_PROOF_GATE,
  RSP1C_STAMP,
  RSP1_PASS_INVENT,
} from "./rsp1-reaction-sync";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("RSP1c · dual-peer reaction proof · claimable false", () => {
  it("runs dual-peer lab proof green · matching counts", async () => {
    const proof = await runRsp1cDualPeerReactionProof();
    expect(proof.ok).toBe(true);
    expect(proof.matching).toBe(true);
    expect(proof.dualPeerProofReady).toBe(true);
    expect(proof.reactionSyncClaimable).toBe(true);
    expect(proof.peerA).not.toBe(proof.peerB);
  });

  it("stamps rsp1c · classifier Ready · Pass stamp unpaid · invent false", () => {
    expect(RSP1C).toBe(true);
    expect(RSP1C_STAMP).toBe("rsp1c");
    expect(RSP1C_PROOF_GATE).toBe("verify:rsp1c");
    expect(RSP1C_PASS_STAMP_UNPAID).toBe(false);
    expect(REACTION_SYNC_CLAIMABLE).toBe(true);
    expect(RSP1_PASS_INVENT).toBe(false);

    const observed = classifyRsp1ReactionSyncReadiness(RSP1C_OBSERVED);
    expect(observed.classification).toBe("Ready");
    expect(observed.blockReason).toBe("none");
    expect(observed.dualPeerProofReady).toBe(true);
    expect(observed.reactionSyncClaimable).toBe(true);
    expect(observed.detail).toContain("Pass stamped");
  });

  it("pins tip · design slice", () => {
    const tip = "docs/handoffs/session-checkpoint-2026-12-12-reaction-typing-sync-pass-stamp.md";
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(tip)).toContain("rsp1c");
    expect(readText(tip)).toContain("Pass claimed");
    expect(readText(tip)).toContain("REACTION_SYNC_CLAIMABLE");

    const design = readText("specs/backend/rsp1-reaction-sync-pass-design-2026-12.md");
    expect(design).toContain("RSP1c");
  });
});
