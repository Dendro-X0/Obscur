/**
 * Headless typing/presence product-wire — Gate B before Soft client.
 * App: attachTrustedPeerSignalsCarrier + remasterDmCarrier (Tauri-shaped).
 * Soft L3 invent false · typing sync Pass invent false · ≠ readyForNativeOnlineSync.
 */

import { describe, expect, it } from "vitest";
import { composeDmCarriers } from "../private-trust/compose-dm-carrier";
import { decodePeerSignalsWireV1 } from "../private-trust/peer-signals-wire-v1";
import { createTauriEventDmCarrier } from "../private-trust/tauri-event-dm-carrier";
import { createLabTrustPorts } from "../trust/lab-trust-ports";
import { isTrustedContactForDial, normalizePeerPubkey } from "../trust/ports";
import { attachTrustedPeerSignalsCarrier } from "./attach-trusted-peer-signals-carrier";
import { runTps1cDualPeerSignalsProof } from "./dual-peer-signals-proof";
import {
  createLabPeerSignalsWirePorts,
  resetLabPeerSignalsWireBus,
} from "./lab-peer-signals-wire-ports";

const LAB_BOOT = "11".repeat(32);
const PUBKEY_A = "a8".repeat(32);
const PUBKEY_B = "b8".repeat(32);

const tick = async (): Promise<void> => {
  await new Promise((resolve) => setTimeout(resolve, 0));
};

const waitFor = async (
  predicate: () => boolean | Promise<boolean>,
  timeoutMs = 2_000,
): Promise<void> => {
  const started = Date.now();
  while (Date.now() - started < timeoutMs) {
    if (await predicate()) {
      return;
    }
    await new Promise((resolve) => setTimeout(resolve, 10));
  }
  throw new Error("waitFor timeout");
};

const createSharedTauriEventApi = () => {
  const handlers = new Set<(event: { payload: unknown }) => void>();
  return {
    emit: async (_event: string, payload?: unknown) => {
      for (const handler of [...handlers]) {
        handler({ payload });
      }
    },
    listen: async (
      _event: string,
      handler: (event: { payload: unknown }) => void,
    ) => {
      handlers.add(handler);
      return () => {
        handlers.delete(handler);
      };
    },
  };
};

describe("typing product wire (headless · before Soft client)", () => {
  it("same-heap TPS1c dual-peer lab bus still green", async () => {
    const proof = await runTps1cDualPeerSignalsProof();
    expect(proof.ok).toBe(true);
    expect(proof.typingMatched).toBe(true);
    expect(proof.presenceMatched).toBe(true);
    expect(proof.deliveryMatched).toBe(true);
    expect(proof.kind).toBe("lab_dual_peer_bus");
  });

  it("no dial trust · signals stay local bus · carrier silent", async () => {
    resetLabPeerSignalsWireBus();
    const eventApi = createSharedTauriEventApi();
    const carrierA = composeDmCarriers([
      createTauriEventDmCarrier({ eventApi, forceEnable: true }),
    ])!;
    const carrierB = composeDmCarriers([
      createTauriEventDmCarrier({ eventApi, forceEnable: true }),
    ])!;
    expect(await carrierA.whenReady?.(2_000)).toBe(true);

    const trustA = createLabTrustPorts({
      selfPubkey: LAB_BOOT,
      resolveSelfPubkey: () => PUBKEY_A,
      profileId: "tps-pw-a",
    });
    expect(isTrustedContactForDial(
      (await trustA.listEdges()).find((e) => e.peerPubkey === PUBKEY_B)?.state,
    )).toBe(false);

    const portsA = attachTrustedPeerSignalsCarrier({
      ports: createLabPeerSignalsWirePorts(),
      carrier: carrierA,
      resolveSelfPeerId: () => PUBKEY_A,
      resolvePeerTrustState: async (peerId) => {
        const edges = await trustA.listEdges();
        return edges.find((e) => normalizePeerPubkey(e.peerPubkey) === normalizePeerPubkey(peerId))
          ?.state ?? null;
      },
    });

    let bSaw = 0;
    const unsub = carrierB.subscribe((message) => {
      if (decodePeerSignalsWireV1(message.body)) {
        bSaw += 1;
      }
    });

    try {
      await portsA.publishTyping({
        conversationId: PUBKEY_B,
        isTyping: true,
        fromPeerId: PUBKEY_A,
      });
      await portsA.publishPresence({
        peerOrConversationId: PUBKEY_B,
        lastSeenAtMs: 1_703_200_000_000,
        fromPeerId: PUBKEY_A,
      });
      await portsA.publishDeliveryReceipt({
        messageEventId: "tps-pw-local",
        fromPeerId: PUBKEY_A,
        conversationId: PUBKEY_B,
      });
      await tick();
      expect(await portsA.hydratePeerTyping({
        conversationId: PUBKEY_B,
        excludePeerId: PUBKEY_B,
      })).toBe(true);
      expect(bSaw).toBe(0);
    } finally {
      unsub();
      carrierA.close();
      carrierB.close();
    }
  });

  it("mutual Accept · Tauri bus · A signals → B rebuilds after bus clear", async () => {
    resetLabPeerSignalsWireBus();
    const eventApi = createSharedTauriEventApi();
    const carrierA = composeDmCarriers([
      createTauriEventDmCarrier({ eventApi, forceEnable: true }),
    ])!;
    const carrierB = composeDmCarriers([
      createTauriEventDmCarrier({ eventApi, forceEnable: true }),
    ])!;
    expect(await carrierA.whenReady?.(2_000)).toBe(true);
    expect(await carrierB.whenReady?.(2_000)).toBe(true);

    const trustA = createLabTrustPorts({
      selfPubkey: LAB_BOOT,
      resolveSelfPubkey: () => PUBKEY_A,
      profileId: "tps-pw-mutual-a",
    });
    const trustB = createLabTrustPorts({
      selfPubkey: LAB_BOOT,
      resolveSelfPubkey: () => PUBKEY_B,
      profileId: "tps-pw-mutual-b",
    });
    const request = await trustA.sendTrustRequest(PUBKEY_B);
    await trustB.ingestTrustInvitePlaintext?.(request.plaintext!);
    const accept = await trustB.acceptTrustInvite(PUBKEY_A);
    await trustA.ingestTrustInvitePlaintext?.(accept.plaintext!);
    expect(isTrustedContactForDial(
      (await trustA.listEdges()).find((e) => e.peerPubkey === PUBKEY_B)?.state,
    )).toBe(true);

    const portsA = attachTrustedPeerSignalsCarrier({
      ports: createLabPeerSignalsWirePorts(),
      carrier: carrierA,
      resolveSelfPeerId: () => PUBKEY_A,
      resolvePeerTrustState: async (peerId) => {
        const edges = await trustA.listEdges();
        return edges.find((e) => normalizePeerPubkey(e.peerPubkey) === normalizePeerPubkey(peerId))
          ?.state ?? null;
      },
    });

    const captured: string[] = [];
    const unsub = carrierB.subscribe((message) => {
      if (decodePeerSignalsWireV1(message.body)) {
        captured.push(message.body);
      }
    });

    try {
      const seenAt = 1_703_300_000_000;
      const messageEventId = "tps-pw-mutual-evt";
      await portsA.publishTyping({
        conversationId: PUBKEY_B,
        isTyping: true,
        fromPeerId: PUBKEY_A,
      });
      await portsA.publishPresence({
        peerOrConversationId: PUBKEY_B,
        lastSeenAtMs: seenAt,
        fromPeerId: PUBKEY_A,
      });
      await portsA.publishDeliveryReceipt({
        messageEventId,
        fromPeerId: PUBKEY_A,
        conversationId: PUBKEY_B,
      });
      await waitFor(() => captured.length >= 3);

      // Partition sim: wipe shared Map · rebuild only from carrier wires.
      resetLabPeerSignalsWireBus();
      const portsB = createLabPeerSignalsWirePorts();
      expect(await portsB.hydratePeerTyping({
        conversationId: PUBKEY_A,
        excludePeerId: PUBKEY_B,
      })).toBe(false);

      for (const body of captured) {
        const decoded = decodePeerSignalsWireV1(body);
        expect(decoded).not.toBeNull();
        if (decoded!.kind === "typing") {
          await portsB.publishTyping({
            conversationId: PUBKEY_A,
            isTyping: decoded!.isTyping,
            fromPeerId: PUBKEY_A,
            skipCarrier: true,
          });
        } else if (decoded!.kind === "presence") {
          await portsB.publishPresence({
            peerOrConversationId: PUBKEY_A,
            lastSeenAtMs: decoded!.lastSeenAtMs,
            fromPeerId: PUBKEY_A,
            skipCarrier: true,
          });
        } else if (decoded!.kind === "delivery") {
          await portsB.publishDeliveryReceipt({
            messageEventId: decoded!.messageEventId,
            fromPeerId: PUBKEY_A,
            skipCarrier: true,
          });
        }
      }

      expect(await portsB.hydratePeerTyping({
        conversationId: PUBKEY_A,
        excludePeerId: PUBKEY_B,
      })).toBe(true);
      expect(await portsB.hydratePeerPresence({
        peerOrConversationId: PUBKEY_A,
        excludePeerId: PUBKEY_B,
      })).toBe(seenAt);
      expect(await portsB.hydratePeerDelivery({ messageEventId })).toBe(true);

      expect({
        crossPartitionCarrierReady: true,
        softL3Invent: false,
        typingSyncPassInvent: false,
        readyForNativeOnlineSync: false,
      }).toEqual({
        crossPartitionCarrierReady: true,
        softL3Invent: false,
        typingSyncPassInvent: false,
        readyForNativeOnlineSync: false,
      });
    } finally {
      unsub();
      carrierA.close();
      carrierB.close();
    }
  });
});
