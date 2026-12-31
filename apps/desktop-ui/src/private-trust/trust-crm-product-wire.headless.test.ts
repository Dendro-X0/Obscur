/**
 * Headless product-wire CRM proof — Gate B before Soft client.
 * Mirrors App.tsx: boot self may be stale/LAB · resolveSelfPubkey is live ·
 * subscribeDmCarrierTrustCrm ingests invite/leave on the peer.
 * Soft L3 invent false · Pass invent false · ≠ CodaCtrl Soft invent.
 */

import { describe, expect, it } from "vitest";
import { createLabTrustPorts } from "../trust/lab-trust-ports";
import { partitionTrustSidebarEdges } from "./trust-sidebar-lanes";
import { createBroadcastChannelDmCarrier } from "./broadcast-channel-dm-carrier";
import {
  createDmCarrierDeliverHomeEnvelope,
  subscribeDmCarrierTrustCrm,
} from "./dm-carrier-trust-crm";

const LAB_BOOT = "11".repeat(32);
const PUBKEY_A = "a8".repeat(32);
const PUBKEY_B = "b8".repeat(32);

const createLinkedChannelFactory = (): ((name: string) => BroadcastChannel) => {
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
};

const tick = async (): Promise<void> => {
  await new Promise((resolve) => setTimeout(resolve, 0));
};

describe("trust CRM product wire (headless · before Soft client)", () => {
  it("B invite → A Requests pending · leave demotes both · boot LAB_SELF does not poison fromPubkey", async () => {
    const channelFactory = createLinkedChannelFactory();
    const carrierA = createBroadcastChannelDmCarrier({ channelFactory });
    const carrierB = createBroadcastChannelDmCarrier({ channelFactory });
    expect(carrierA).not.toBeNull();
    expect(carrierB).not.toBeNull();

    // Product shape: deliver uses live resolve · ports boot may be LAB_SELF.
    const deliverA = createDmCarrierDeliverHomeEnvelope({
      carrier: carrierA!,
      resolveFromPubkey: () => PUBKEY_A,
    });
    const deliverB = createDmCarrierDeliverHomeEnvelope({
      carrier: carrierB!,
      resolveFromPubkey: () => PUBKEY_B,
    });

    const profileA = createLabTrustPorts({
      selfPubkey: LAB_BOOT,
      resolveSelfPubkey: () => PUBKEY_A,
      deliverHomeEnvelope: deliverA,
    });
    const profileB = createLabTrustPorts({
      selfPubkey: LAB_BOOT,
      resolveSelfPubkey: () => PUBKEY_B,
      deliverHomeEnvelope: deliverB,
    });

    const unsubA = subscribeDmCarrierTrustCrm({
      carrier: carrierA!,
      selfPeerId: PUBKEY_A,
      ingestPlaintext: async (plaintext) => {
        await profileA.ingestTrustInvitePlaintext?.(plaintext);
      },
    });
    const unsubB = subscribeDmCarrierTrustCrm({
      carrier: carrierB!,
      selfPeerId: PUBKEY_B,
      ingestPlaintext: async (plaintext) => {
        await profileB.ingestTrustInvitePlaintext?.(plaintext);
      },
    });

    try {
      // B → A invitation (the failing live path).
      const invite = await profileB.sendTrustRequest(PUBKEY_A);
      expect(invite.deliveryStatus).toBe("accepted");
      expect(invite.plaintext).toContain(PUBKEY_B);
      expect(invite.plaintext).not.toContain(LAB_BOOT);
      await tick();

      const aEdges = await profileA.listEdges();
      const aPending = aEdges.find((row) => row.peerPubkey === PUBKEY_B);
      expect(aPending?.state).toBe("pending");

      // Requests lane (Chats triage) must surface the inbound invite.
      const requestsLane = partitionTrustSidebarEdges(aEdges).requests;
      expect(requestsLane.some((row) => row.peerPubkey === PUBKEY_B && row.state === "pending"))
        .toBe(true);

      // Mutual Accept → trusted both sides.
      const accept = await profileA.acceptTrustInvite(PUBKEY_B);
      expect(accept.deliveryStatus).toBe("accepted");
      await tick();
      expect((await profileA.listEdges()).find((row) => row.peerPubkey === PUBKEY_B)?.state)
        .toBe("trusted");
      expect((await profileB.listEdges()).find((row) => row.peerPubkey === PUBKEY_A)?.state)
        .toBe("trusted");

      // A leave → B demoted (E2E notify · not local-only).
      await profileA.leavePeer(PUBKEY_B);
      await tick();
      expect((await profileA.listEdges()).find((row) => row.peerPubkey === PUBKEY_B))
        .toBeUndefined();
      expect((await profileB.listEdges()).find((row) => row.peerPubkey === PUBKEY_A))
        .toBeUndefined();
    } finally {
      unsubA();
      unsubB();
      carrierA?.close();
      carrierB?.close();
    }
  });

  it("Tauri-shaped bus · B invite → A pending (cross-partition path)", async () => {
    const handlers = new Set<(event: { payload: unknown }) => void>();
    const eventApi = {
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
    const { createTauriEventDmCarrier } = await import("./tauri-event-dm-carrier");
    const { composeDmCarriers } = await import("./compose-dm-carrier");
    const tauriA = createTauriEventDmCarrier({ eventApi, forceEnable: true });
    const tauriB = createTauriEventDmCarrier({ eventApi, forceEnable: true });
    const carrierA = composeDmCarriers([tauriA]);
    const carrierB = composeDmCarriers([tauriB]);
    expect(carrierA).not.toBeNull();
    expect(carrierB).not.toBeNull();
    expect(await carrierA!.whenReady?.(2_000)).toBe(true);
    expect(await carrierB!.whenReady?.(2_000)).toBe(true);

    const deliverB = createDmCarrierDeliverHomeEnvelope({
      carrier: carrierB!,
      resolveFromPubkey: () => PUBKEY_B,
    });
    const profileA = createLabTrustPorts({
      selfPubkey: LAB_BOOT,
      resolveSelfPubkey: () => PUBKEY_A,
    });
    const profileB = createLabTrustPorts({
      selfPubkey: LAB_BOOT,
      resolveSelfPubkey: () => PUBKEY_B,
      deliverHomeEnvelope: deliverB,
    });
    const unsubA = subscribeDmCarrierTrustCrm({
      carrier: carrierA!,
      selfPeerId: PUBKEY_A,
      ingestPlaintext: async (plaintext) => {
        await profileA.ingestTrustInvitePlaintext?.(plaintext);
      },
    });
    try {
      const invite = await profileB.sendTrustRequest(PUBKEY_A);
      expect(invite.deliveryStatus).toBe("accepted");
      await tick();
      expect((await profileA.listEdges()).find((row) => row.peerPubkey === PUBKEY_B)?.state)
        .toBe("pending");
    } finally {
      unsubA();
      carrierA?.close();
      carrierB?.close();
    }
  });

  it("without CRM subscribe · B invite never lands on A (regress the shell hole)", async () => {
    const channelFactory = createLinkedChannelFactory();
    const carrierA = createBroadcastChannelDmCarrier({ channelFactory });
    const carrierB = createBroadcastChannelDmCarrier({ channelFactory });
    const deliverB = createDmCarrierDeliverHomeEnvelope({
      carrier: carrierB!,
      resolveFromPubkey: () => PUBKEY_B,
    });
    const profileA = createLabTrustPorts({
      selfPubkey: LAB_BOOT,
      resolveSelfPubkey: () => PUBKEY_A,
    });
    const profileB = createLabTrustPorts({
      selfPubkey: LAB_BOOT,
      resolveSelfPubkey: () => PUBKEY_B,
      deliverHomeEnvelope: deliverB,
    });
    // Intentionally no subscribeDmCarrierTrustCrm on A.
    try {
      const invite = await profileB.sendTrustRequest(PUBKEY_A);
      expect(invite.deliveryStatus).toBe("accepted");
      await tick();
      expect((await profileA.listEdges()).find((row) => row.peerPubkey === PUBKEY_B))
        .toBeUndefined();
    } finally {
      carrierA?.close();
      carrierB?.close();
    }
  });
});
