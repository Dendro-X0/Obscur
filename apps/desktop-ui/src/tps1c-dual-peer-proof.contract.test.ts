/**
 * TPS1c — dual-peer typing/presence/delivery proof · Preflight Ready · Pass stamp unpaid.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { runTps1cDualPeerSignalsProof } from "./product-signals";
import {
  classifyTps1SyncReadiness,
  TPS1C,
  TPS1C_OBSERVED,
  TPS1C_PASS_STAMP_UNPAID,
  TPS1C_PROOF_GATE,
  TPS1C_STAMP,
  TPS1_PASS_INVENT,
  TYPING_PRESENCE_DELIVERY_SYNC_CLAIMABLE,
} from "./tpd-sync-pass";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("TPS1c · dual-peer signals proof · claimable false", () => {
  it("runs dual-peer lab proof green · typing+presence+delivery", async () => {
    const proof = await runTps1cDualPeerSignalsProof();
    expect(proof.ok).toBe(true);
    expect(proof.typingMatched).toBe(true);
    expect(proof.presenceMatched).toBe(true);
    expect(proof.deliveryMatched).toBe(true);
    expect(proof.dualPeerProofReady).toBe(true);
    expect(proof.typingPresenceDeliverySyncClaimable).toBe(true);
    expect(proof.peerA).not.toBe(proof.peerB);
  });

  it("stamps tps1c · classifier Ready · Pass stamp unpaid · invent false", () => {
    expect(TPS1C).toBe(true);
    expect(TPS1C_STAMP).toBe("tps1c");
    expect(TPS1C_PROOF_GATE).toBe("verify:tps1c");
    expect(TPS1C_PASS_STAMP_UNPAID).toBe(false);
    expect(TYPING_PRESENCE_DELIVERY_SYNC_CLAIMABLE).toBe(true);
    expect(TPS1_PASS_INVENT).toBe(false);

    const observed = classifyTps1SyncReadiness(TPS1C_OBSERVED);
    expect(observed.classification).toBe("Ready");
    expect(observed.blockReason).toBe("none");
    expect(observed.dualPeerProofReady).toBe(true);
    expect(observed.typingPresenceDeliverySyncClaimable).toBe(true);
    expect(observed.detail).toContain("Pass stamped");
  });

  it("pins tip · design slice", () => {
    const tip = "docs/handoffs/session-checkpoint-2026-12-12-reaction-typing-sync-pass-stamp.md";
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(tip)).toContain("tps1c");
    expect(readText(tip)).toContain("Pass claimed");
    expect(readText(tip)).toContain("TYPING_PRESENCE_DELIVERY_SYNC_CLAIMABLE");

    const design = readText("specs/backend/tpd-sync-pass-design-2026-12.md");
    expect(design).toContain("TPS1c");
  });
});
