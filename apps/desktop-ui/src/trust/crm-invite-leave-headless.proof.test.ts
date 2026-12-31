/**
 * Headless product-wire proof — Invite B→A Requests + leave demote.
 * Mirrors live shell: boot self ≠ live resolveSelfPubkey + subscribeDmCarrierTrustCrm.
 * Soft / CodaCtrl client deferred until this green · Soft L3 invent false · Pass invent false.
 */

import { describe, expect, it } from "vitest";
import { createBroadcastChannelDmCarrier } from "../private-trust/broadcast-channel-dm-carrier";
import {
  createDmCarrierDeliverHomeEnvelope,
  subscribeDmCarrierTrustCrm,
} from "../private-trust/dm-carrier-trust-crm";
import { partitionTrustSidebarEdges } from "../private-trust/trust-sidebar-lanes";
import { createLabTrustPorts } from "./lab-trust-ports";
import { normalizePeerPubkey } from "./ports";

type FakeChannel = BroadcastChannel & {
  _listeners: Set<(event: MessageEvent) => void>;
};

const createLinkedBroadcastPair = (): {
  factoryA: (name: string) => BroadcastChannel;
  factoryB: (name: string) => BroadcastChannel;
} => {
  const buses = new Map<string, Set<FakeChannel>>();
  const make = (name: string): FakeChannel => {
    const bus = buses.get(name) ?? new Set<FakeChannel>();
    buses.set(name, bus);
    const listeners = new Set<(event: MessageEvent) => void>();
    const channel = {
      _listeners: listeners,
      name,
      postMessage: (data: unknown) => {
        for (const peer of [...bus]) {
          if (peer === channel) {
            continue;
          }
          for (const listener of [...peer._listeners]) {
            listener({ data } as MessageEvent);
          }
        }
      },
      addEventListener: (_type: string, listener: EventListener) => {
        listeners.add(listener as (event: MessageEvent) => void);
      },
      removeEventListener: (_type: string, listener: EventListener) => {
        listeners.delete(listener as (event: MessageEvent) => void);
      },
      close: () => {
        bus.delete(channel);
        listeners.clear();
      },
    } as unknown as FakeChannel;
    bus.add(channel);
    return channel;
  };
  return {
    factoryA: (name: string) => make(name),
    factoryB: (name: string) => make(name),
  };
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

/** Boot trap that previously broke B→A invite ingest (LAB_SELF / stale). */
const BOOT_TRAP = "11".repeat(32);
const LIVE_A = "a8".repeat(32);
const LIVE_B = "b8".repeat(32);

describe("crm invite/leave headless product wire", () => {
  it("B invite → A Requests pending · Accept mutual · leave demotes both", async () => {
    const { factoryA, factoryB } = createLinkedBroadcastPair();
    const carrierA = createBroadcastChannelDmCarrier({ channelFactory: factoryA })!;
    const carrierB = createBroadcastChannelDmCarrier({ channelFactory: factoryB })!;

    const deliverA = createDmCarrierDeliverHomeEnvelope({
      carrier: carrierA,
      resolveFromPubkey: () => LIVE_A,
    });
    const deliverB = createDmCarrierDeliverHomeEnvelope({
      carrier: carrierB,
      resolveFromPubkey: () => LIVE_B,
    });

    // Product shape: boot trap + live resolveSelfPubkey (App.tsx wire).
    const trustA = createLabTrustPorts({
      selfPubkey: BOOT_TRAP,
      resolveSelfPubkey: () => LIVE_A,
      deliverHomeEnvelope: deliverA,
    });
    const trustB = createLabTrustPorts({
      selfPubkey: BOOT_TRAP,
      resolveSelfPubkey: () => LIVE_B,
      deliverHomeEnvelope: deliverB,
    });

    const unsubA = subscribeDmCarrierTrustCrm({
      carrier: carrierA,
      selfPeerId: LIVE_A,
      ingestPlaintext: async (plaintext) => {
        await trustA.ingestTrustInvitePlaintext?.(plaintext);
      },
    });
    const unsubB = subscribeDmCarrierTrustCrm({
      carrier: carrierB,
      selfPeerId: LIVE_B,
      ingestPlaintext: async (plaintext) => {
        await trustB.ingestTrustInvitePlaintext?.(plaintext);
      },
    });

    try {
      // B → A invitation (named product fail: Requests empty on A).
      const invite = await trustB.sendTrustRequest(LIVE_A);
      expect(invite.deliveryStatus).toBe("accepted");
      expect(invite.edge.state).toBe("pending");

      await waitFor(async () => {
        const edge = (await trustA.listEdges()).find(
          (row) => normalizePeerPubkey(row.peerPubkey) === LIVE_B,
        );
        return edge?.state === "pending";
      });

      const aEdges = await trustA.listEdges();
      const requests = partitionTrustSidebarEdges(aEdges).requests;
      expect(requests.some((row) => normalizePeerPubkey(row.peerPubkey) === LIVE_B)).toBe(true);

      // Accept → mutual trusted.
      const accept = await trustA.acceptTrustInvite(LIVE_B);
      expect(accept.deliveryStatus).toBe("accepted");
      await waitFor(async () => {
        const bSeesA = (await trustB.listEdges()).find(
          (row) => normalizePeerPubkey(row.peerPubkey) === LIVE_A,
        );
        return bSeesA?.state === "trusted";
      });
      expect(
        (await trustA.listEdges()).find((row) => normalizePeerPubkey(row.peerPubkey) === LIVE_B)
          ?.state,
      ).toBe("trusted");

      // Leave A→B demotes B (named product fail: leave local-only).
      await trustA.leavePeer(LIVE_B);
      await waitFor(async () => {
        const still = (await trustB.listEdges()).find(
          (row) => normalizePeerPubkey(row.peerPubkey) === LIVE_A,
        );
        return still === undefined;
      });
      expect(
        (await trustA.listEdges()).find((row) => normalizePeerPubkey(row.peerPubkey) === LIVE_B),
      ).toBeUndefined();
      expect(partitionTrustSidebarEdges(await trustA.listEdges()).requests).toHaveLength(0);
    } finally {
      unsubA();
      unsubB();
      carrierA.close();
      carrierB.close();
    }
  });

  it("boot-only self without resolveSelfPubkey fails B→A ingest (regression fence)", async () => {
    const { factoryA, factoryB } = createLinkedBroadcastPair();
    const carrierA = createBroadcastChannelDmCarrier({ channelFactory: factoryA })!;
    const carrierB = createBroadcastChannelDmCarrier({ channelFactory: factoryB })!;

    const deliverB = createDmCarrierDeliverHomeEnvelope({
      carrier: carrierB,
      resolveFromPubkey: () => LIVE_B,
    });

    // Broken boot shape: B encodes from BOOT_TRAP while A listens as LIVE_A.
    const trustBBroken = createLabTrustPorts({
      selfPubkey: BOOT_TRAP,
      deliverHomeEnvelope: deliverB,
    });
    const trustA = createLabTrustPorts({
      selfPubkey: LIVE_A,
      resolveSelfPubkey: () => LIVE_A,
      deliverHomeEnvelope: createDmCarrierDeliverHomeEnvelope({
        carrier: carrierA,
        resolveFromPubkey: () => LIVE_A,
      }),
    });

    const unsubA = subscribeDmCarrierTrustCrm({
      carrier: carrierA,
      selfPeerId: LIVE_A,
      ingestPlaintext: async (plaintext) => {
        await trustA.ingestTrustInvitePlaintext?.(plaintext);
      },
    });

    try {
      const invite = await trustBBroken.sendTrustRequest(LIVE_A);
      expect(invite.deliveryStatus).toBe("accepted");
      await new Promise((resolve) => setTimeout(resolve, 50));
      // Carrier may deliver, but invite body fromPubkey=BOOT_TRAP · to=LIVE_A —
      // A ingest resolves peer correctly for trust_request (peer=from). Pending CAN land
      // when toPubkey matches. The live-key bug is B's fromPubkey ≠ B's real key on A's CRM.
      const edge = (await trustA.listEdges()).find(
        (row) => normalizePeerPubkey(row.peerPubkey) === BOOT_TRAP
          || normalizePeerPubkey(row.peerPubkey) === LIVE_B,
      );
      // Without resolveSelf, A records BOOT_TRAP as the peer — not LIVE_B (Requests ghost).
      expect(edge?.peerPubkey).toBe(BOOT_TRAP);
      expect(
        (await trustA.listEdges()).some(
          (row) => normalizePeerPubkey(row.peerPubkey) === LIVE_B,
        ),
      ).toBe(false);
    } finally {
      unsubA();
      carrierA.close();
      carrierB.close();
    }
  });
});
