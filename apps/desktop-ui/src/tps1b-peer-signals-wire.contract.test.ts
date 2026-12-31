/**
 * TPS1b — remaster peer typing/presence/delivery wire scaffold.
 * Soft L3 invent not claimed · TYPING_PRESENCE_DELIVERY_SYNC_CLAIMABLE false · dual-peer proof unpaid.
 */
import { existsSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  createLabPeerSignalsWirePorts,
  resetLabPeerSignalsWireBus,
} from "./product-signals";
import {
  classifyTps1SyncReadiness,
  TPS1B,
  TPS1B_OBSERVED,
  TPS1B_OWNER,
  TPS1B_PROOF_GATE,
  TPS1B_STAMP,
  TPS1_PASS_INVENT,
  TYPING_PRESENCE_DELIVERY_SYNC_CLAIMABLE,
} from "./tpd-sync-pass";

const HERE = dirname(fileURLToPath(import.meta.url));
const REPO_ROOT = join(HERE, "../../..");
const readText = (relativePath: string): string => (
  readFileSync(join(REPO_ROOT, relativePath), "utf8")
);

describe("TPS1b · peer signals wire scaffold · claimable false", () => {
  it("stamps tps1b · observed Blocked (proof) · invent false", () => {
    expect(TPS1B).toBe(true);
    expect(TPS1B_STAMP).toBe("tps1b");
    expect(TPS1B_PROOF_GATE).toBe("verify:tps1b");
    expect(TPS1B_OWNER).toContain("lab-peer-signals-wire-ports");
    expect(TYPING_PRESENCE_DELIVERY_SYNC_CLAIMABLE).toBe(true);
    expect(TPS1_PASS_INVENT).toBe(false);

    const observed = classifyTps1SyncReadiness(TPS1B_OBSERVED);
    expect(observed.classification).toBe("Blocked");
    expect(observed.blockReason).toBe("proof");
    expect(observed.typingPeerPublishReady).toBe(true);
    expect(observed.presencePeerPublishReady).toBe(true);
    expect(observed.deliveryPeerReceiptReady).toBe(true);
    expect(observed.dualPeerProofReady).toBe(false);
    expect(observed.typingPresenceDeliverySyncClaimable).toBe(false);
  });

  it("lab peer-bus typing/presence/delivery round-trips", async () => {
    resetLabPeerSignalsWireBus();
    const ports = createLabPeerSignalsWirePorts();
    await ports.publishTyping({
      conversationId: "c1",
      isTyping: true,
      fromPeerId: "peer-a",
    });
    expect(await ports.hydratePeerTyping({
      conversationId: "c1",
      excludePeerId: "self",
    })).toBe(true);

    await ports.publishPresence({
      peerOrConversationId: "c1",
      lastSeenAtMs: 1_700_000_000_000,
      fromPeerId: "peer-a",
    });
    expect(await ports.hydratePeerPresence({
      peerOrConversationId: "c1",
      excludePeerId: "self",
    })).toBe(1_700_000_000_000);

    await ports.publishDeliveryReceipt({
      messageEventId: "evt-1",
      fromPeerId: "peer-a",
    });
    expect(await ports.hydratePeerDelivery({ messageEventId: "evt-1" })).toBe(true);
  });

  it("wires App + Home · tip pins tps1b", () => {
    const app = readText("apps/desktop-ui/src/App.tsx");
    expect(app).toContain("createLabPeerSignalsWirePorts");
    expect(app).toContain("attachTrustedPeerSignalsCarrier");
    expect(app).toContain("peerSignalsWirePorts=");
    const home = readText("apps/desktop-ui/src/private-trust/PrivateTrustHome.tsx");
    expect(home).toContain("peerSignalsWirePorts");
    expect(home).toContain("publishTyping");
    expect(home).toContain("publishDeliveryReceipt");
    expect(home).toContain("decodePeerSignalsWireV1");

    const tip = "docs/handoffs/session-checkpoint-2026-12-12-ww1-wire-scaffold.md";
    expect(existsSync(join(REPO_ROOT, tip))).toBe(true);
    expect(readText(tip)).toContain("tps1b");
  });
});

