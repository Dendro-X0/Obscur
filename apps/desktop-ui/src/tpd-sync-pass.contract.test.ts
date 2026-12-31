/**
 * TPS1a — typing/presence/delivery sync Pass named ask · Design + classifier · invent false.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  TYPING_PRESENCE_DELIVERY_POLISH_WAVE1_DELIVERY_SYNC_PASS,
  TYPING_PRESENCE_DELIVERY_POLISH_WAVE1_PASS_INVENT,
  TYPING_PRESENCE_DELIVERY_POLISH_WAVE1_PRESENCE_SYNC_PASS,
  TYPING_PRESENCE_DELIVERY_POLISH_WAVE1_TYPING_SYNC_PASS,
} from "./typing-presence-delivery-polish-wave1";
import {
  classifyTps1SyncReadiness,
  TPS1,
  TPS1_ASK_ENV,
  TPS1_DELIVERY_SYNC_PASS,
  TPS1_GA_CLAIMABLE,
  TPS1_MAIN_SHELL_DUMP,
  TPS1_NAMED_ASK,
  TPS1_OWNER,
  TPS1_PASS_INVENT,
  TPS1_PRESENCE_SYNC_PASS,
  TPS1_PROOF_GATE,
  TPS1_SOFT_L3_INVENT,
  TPS1_STAMP,
  TPS1_SURFACES,
  TPS1_TPD1_AS_PASS,
  TPS1_TYPING_SYNC_PASS,
  TPS1A_OBSERVED,
  TYPING_PRESENCE_DELIVERY_SYNC_CLAIMABLE,
} from "./tpd-sync-pass";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("TPS1 · typing/presence/delivery sync Pass · TPS1a · claimable false", () => {
  it("pins design · frontend · invent false · TPD1 ≠ Pass · parents retained", () => {
    const design = "specs/backend/tpd-sync-pass-design-2026-12.md";
    const spec = "docs/frontend-spec-tpd-sync-pass.md";
    const tip = "docs/handoffs/session-checkpoint-2026-12-12-tpd-sync-pass.md";
    expect(existsSync(join(REPO_ROOT, design))).toBe(true);
    expect(existsSync(join(REPO_ROOT, spec))).toBe(true);
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(design)).toContain("TPS1");
    expect(readText(design)).toContain("TYPING_PRESENCE_DELIVERY_SYNC_CLAIMABLE");
    expect(readText(design)).toContain("Blocked (incomplete_wire)");
    expect(readText(design)).toContain("TPS1a");
    expect(readText(design)).toContain("TPS1b");
    expect(readText(design)).toContain("TPS1c");
    expect(readText(spec)).toContain("verify:tps1");
    expect(readText(tip)).toContain("Pass stamp refused");

    expect(TPS1).toBe(true);
    expect(TPS1_PASS_INVENT).toBe(false);
    expect(TYPING_PRESENCE_DELIVERY_SYNC_CLAIMABLE).toBe(true);
    expect(TPS1_TYPING_SYNC_PASS).toBe(true);
    expect(TPS1_PRESENCE_SYNC_PASS).toBe(true);
    expect(TPS1_DELIVERY_SYNC_PASS).toBe(true);
    expect(TPS1_SOFT_L3_INVENT).toBe(false);
    expect(TPS1_MAIN_SHELL_DUMP).toBe(false);
    expect(TPS1_GA_CLAIMABLE).toBe(false);
    expect(TPS1_TPD1_AS_PASS).toBe(false);
    expect(TPS1_ASK_ENV).toBe(false);
    expect(TPS1_NAMED_ASK).toBe("typing/presence/delivery sync Pass");
    expect(TPS1_PROOF_GATE).toBe("verify:tps1");
    expect(TPS1_STAMP).toBe("tps1a");
    expect(TPS1_OWNER).toContain("product-signals/ports.ts");
    expect(TYPING_PRESENCE_DELIVERY_POLISH_WAVE1_PASS_INVENT).toBe(false);
    expect(TYPING_PRESENCE_DELIVERY_POLISH_WAVE1_TYPING_SYNC_PASS).toBe(false);
    expect(TYPING_PRESENCE_DELIVERY_POLISH_WAVE1_PRESENCE_SYNC_PASS).toBe(false);
    expect(TYPING_PRESENCE_DELIVERY_POLISH_WAVE1_DELIVERY_SYNC_PASS).toBe(false);
    expect([...TPS1_SURFACES]).toEqual([
      "tpd-sync-pass",
      "product-signals",
      "TypingIndicatorSurface",
      "TYPING_PRESENCE_DELIVERY_SYNC_CLAIMABLE",
    ]);
  });

  it("readiness classifier refuses claimable · observed remaster is incomplete_wire", () => {
    const observed = classifyTps1SyncReadiness(TPS1A_OBSERVED);
    expect(observed.classification).toBe("Blocked");
    expect(observed.blockReason).toBe("incomplete_wire");
    expect(observed.typingPresenceDeliverySyncClaimable).toBe(false);
    expect(observed.detail).toContain("device-local");

    const inbound = classifyTps1SyncReadiness({
      tpd1ChromeWired: true,
      typingPeerPublishReady: true,
      presencePeerPublishReady: false,
      deliveryPeerReceiptReady: false,
      dualPeerProofReady: false,
    });
    expect(inbound.classification).toBe("Blocked");
    expect(inbound.blockReason).toBe("inbound");
    expect(inbound.typingPresenceDeliverySyncClaimable).toBe(false);

    const proof = classifyTps1SyncReadiness({
      tpd1ChromeWired: true,
      typingPeerPublishReady: true,
      presencePeerPublishReady: true,
      deliveryPeerReceiptReady: true,
      dualPeerProofReady: false,
    });
    expect(proof.classification).toBe("Blocked");
    expect(proof.blockReason).toBe("proof");
    expect(proof.typingPresenceDeliverySyncClaimable).toBe(false);

    const ready = classifyTps1SyncReadiness({
      tpd1ChromeWired: true,
      typingPeerPublishReady: true,
      presencePeerPublishReady: true,
      deliveryPeerReceiptReady: true,
      dualPeerProofReady: true,
    });
    expect(ready.classification).toBe("Ready");
    expect(ready.blockReason).toBe("none");
    expect(ready.typingPresenceDeliverySyncClaimable).toBe(true);
    expect(ready.detail).toContain("Pass stamped");
  });
});
