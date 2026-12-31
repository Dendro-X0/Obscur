import { describe, expect, it } from "vitest";
import { createLabTrustPorts } from "../trust/lab-trust-ports";
import { isTrustHomeListState } from "../trust/ports";
import { createBroadcastChannelDmCarrier } from "./broadcast-channel-dm-carrier";
import {
  createDmCarrierDeliverHomeEnvelope,
  isTrustCrmCarrierBody,
  subscribeDmCarrierTrustCrm,
} from "./dm-carrier-trust-crm";

/**
 * Remaster leave demote + reconnect invite over DM carrier (L1).
 * ≠ Soft L3 Fixed · ≠ Continuity Pass · ≠ invent contacts from chat.
 */
describe("dm-carrier-trust-crm", () => {
  it("leave demotes peer over carrier · reconnect invite lands pending", async () => {
    const pubkeyA = "a7".repeat(32);
    const pubkeyB = "b7".repeat(32);
    const channelFactory = (() => {
      const rooms = new Map<string, Set<(event: MessageEvent) => void>>();
      return (name: string) => {
        if (!rooms.has(name)) {
          rooms.set(name, new Set());
        }
        const listeners = rooms.get(name)!;
        return {
          addEventListener: (_type: string, listener: (event: MessageEvent) => void) => {
            listeners.add(listener);
          },
          removeEventListener: (_type: string, listener: (event: MessageEvent) => void) => {
            listeners.delete(listener);
          },
          postMessage: (data: unknown) => {
            const event = { data } as MessageEvent;
            for (const listener of [...listeners]) {
              listener(event);
            }
          },
          close: () => {
            listeners.clear();
          },
        } as BroadcastChannel;
      };
    })();

    const carrierA = createBroadcastChannelDmCarrier({ channelFactory });
    const carrierB = createBroadcastChannelDmCarrier({ channelFactory });
    expect(carrierA).not.toBeNull();
    expect(carrierB).not.toBeNull();

    const deliverA = createDmCarrierDeliverHomeEnvelope({
      carrier: carrierA!,
      resolveFromPubkey: () => pubkeyA,
    });
    const deliverB = createDmCarrierDeliverHomeEnvelope({
      carrier: carrierB!,
      resolveFromPubkey: () => pubkeyB,
    });

    const profileA = createLabTrustPorts({
      selfPubkey: pubkeyA,
      deliverHomeEnvelope: deliverA,
    });
    const profileB = createLabTrustPorts({
      selfPubkey: pubkeyB,
      deliverHomeEnvelope: deliverB,
    });

    const unsubB = subscribeDmCarrierTrustCrm({
      carrier: carrierB!,
      selfPeerId: pubkeyB,
      ingestPlaintext: async (plaintext) => {
        await profileB.ingestTrustInvitePlaintext?.(plaintext);
      },
    });
    const unsubA = subscribeDmCarrierTrustCrm({
      carrier: carrierA!,
      selfPeerId: pubkeyA,
      ingestPlaintext: async (plaintext) => {
        await profileA.ingestTrustInvitePlaintext?.(plaintext);
      },
    });

    try {
      const request = await profileA.sendTrustRequest(pubkeyB);
      expect(request.deliveryStatus).toBe("accepted");
      await new Promise((resolve) => setTimeout(resolve, 0));
      expect((await profileB.listEdges()).find((row) => row.peerPubkey === pubkeyA)?.state)
        .toBe("pending");

      const accept = await profileB.acceptTrustInvite(pubkeyA);
      expect(accept.deliveryStatus).toBe("accepted");
      await new Promise((resolve) => setTimeout(resolve, 0));
      expect((await profileA.listEdges()).find((row) => row.peerPubkey === pubkeyB)?.state)
        .toBe("trusted");
      expect((await profileB.listEdges()).find((row) => row.peerPubkey === pubkeyA)?.state)
        .toBe("trusted");

      await profileA.leavePeer(pubkeyB);
      await new Promise((resolve) => setTimeout(resolve, 0));

      expect((await profileA.listEdges()).find((row) => row.peerPubkey === pubkeyB))
        .toBeUndefined();
      expect((await profileB.listEdges()).find((row) => row.peerPubkey === pubkeyA))
        .toBeUndefined();
      expect((await profileB.listEdges()).every((row) => isTrustHomeListState(row.state))).toBe(true);

      const reconnect = await profileA.sendTrustRequest(pubkeyB);
      expect(reconnect.edge.state).toBe("pending");
      expect(reconnect.deliveryStatus).toBe("accepted");
      await new Promise((resolve) => setTimeout(resolve, 0));
      expect((await profileB.listEdges()).find((row) => row.peerPubkey === pubkeyA)?.state)
        .toBe("pending");
    } finally {
      unsubA();
      unsubB();
      carrierA?.close();
      carrierB?.close();
    }
  });

  it("chat body is not CRM carrier body", () => {
    expect(isTrustCrmCarrierBody("hey reconnect?")).toBe(false);
    expect(isTrustCrmCarrierBody("obscur.trust.lifecycle.v1:{}")).toBe(true);
    expect(isTrustCrmCarrierBody("obscur.trust.invite.v1:{}")).toBe(true);
  });
});
