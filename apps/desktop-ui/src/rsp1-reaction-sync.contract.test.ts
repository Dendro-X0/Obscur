/**
 * RSP1a — reaction sync Pass named ask · Design + classifier · invent false.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  classifyRsp1ReactionSyncReadiness,
  REACTION_SYNC_CLAIMABLE,
  RSP1,
  RSP1_ASK_ENV,
  RSP1_GA_CLAIMABLE,
  RSP1_MAIN_SHELL_DUMP,
  RSP1_MOP1_AS_PASS,
  RSP1_NAMED_ASK,
  RSP1_OWNER,
  RSP1_PASS_INVENT,
  RSP1_PROOF_GATE,
  RSP1_SOFT_L3_INVENT,
  RSP1_STAMP,
  RSP1_SURFACES,
  RSP1A_OBSERVED,
} from "./rsp1-reaction-sync";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("RSP1 · reaction sync Pass · RSP1a · claimable false", () => {
  it("pins design · frontend · invent false · parents retained", () => {
    const design = "specs/backend/rsp1-reaction-sync-pass-design-2026-12.md";
    const spec = "docs/frontend-spec-rsp1-reaction-sync.md";
    const tip = "docs/handoffs/session-checkpoint-2026-12-11-rsp1-reaction-sync-pass.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(design)).toContain("RSP1");
    expect(readText(design)).toContain("REACTION_SYNC_CLAIMABLE");
    expect(readText(design)).toContain("Blocked (incomplete_wire)");
    expect(readText(design)).toContain("RSP1a");
    expect(readText(design)).toContain("RSP1b");
    expect(readText(design)).toContain("RSP1c");
    expect(readText(spec)).toContain("verify:rsp1");
    expect(readText(tip)).toContain("Pass stamp refused");
    expect(RSP1).toBe(true);
    expect(RSP1_PASS_INVENT).toBe(false);
    expect(REACTION_SYNC_CLAIMABLE).toBe(true);
    expect(RSP1_SOFT_L3_INVENT).toBe(false);
    expect(RSP1_MAIN_SHELL_DUMP).toBe(false);
    expect(RSP1_GA_CLAIMABLE).toBe(false);
    expect(RSP1_MOP1_AS_PASS).toBe(false);
    expect(RSP1_ASK_ENV).toBe(false);
    expect(RSP1_NAMED_ASK).toBe("reaction sync Pass");
    expect(RSP1_PROOF_GATE).toBe("verify:rsp1");
    expect(RSP1_STAMP).toBe("rsp1a");
    expect(RSP1_OWNER).toContain("message-reactions.ts");
    expect([...RSP1_SURFACES]).toEqual([
      "rsp1-reaction-sync",
      "message-reactions",
      "MessageReactionPickerSurface",
      "REACTION_SYNC_CLAIMABLE",
    ]);
  });

  it("readiness classifier refuses claimable · observed remaster is incomplete_wire", () => {
    const observed = classifyRsp1ReactionSyncReadiness(RSP1A_OBSERVED);
    expect(observed.classification).toBe("Blocked");
    expect(observed.blockReason).toBe("incomplete_wire");
    expect(observed.reactionSyncClaimable).toBe(false);
    expect(observed.detail).toContain("device-local");

    const inbound = classifyRsp1ReactionSyncReadiness({
      mop1ChromeWired: true,
      outboundPublishReady: true,
      inboundHydrateReady: false,
      dualPeerProofReady: false,
    });
    expect(inbound.classification).toBe("Blocked");
    expect(inbound.blockReason).toBe("inbound");
    expect(inbound.reactionSyncClaimable).toBe(false);

    const proof = classifyRsp1ReactionSyncReadiness({
      mop1ChromeWired: true,
      outboundPublishReady: true,
      inboundHydrateReady: true,
      dualPeerProofReady: false,
    });
    expect(proof.classification).toBe("Blocked");
    expect(proof.blockReason).toBe("proof");
    expect(proof.reactionSyncClaimable).toBe(false);

    const ready = classifyRsp1ReactionSyncReadiness({
      mop1ChromeWired: true,
      outboundPublishReady: true,
      inboundHydrateReady: true,
      dualPeerProofReady: true,
    });
    expect(ready.classification).toBe("Ready");
    expect(ready.blockReason).toBe("none");
    expect(ready.reactionSyncClaimable).toBe(true);
    expect(ready.detail).toContain("Pass stamped");
  });

  it("device-local residue module stays non-Pass · mop1 contract pins invent false", () => {
    const residue = readText("apps/desktop-ui/src/private-trust/message-reactions.ts");
    expect(residue).toContain("≠ reaction sync Pass");
    expect(residue).toContain("localStorage");
    const mop1 = readText("apps/desktop-ui/src/message-overflow-polish-wave1.ts");
    expect(mop1).toContain("reaction sync Pass false");
    expect(existsSync(join(REPO_ROOT, "apps/desktop-ui/src/message-overflow-polish-wave1.contract.test.ts"))).toBe(true);
  });
});
