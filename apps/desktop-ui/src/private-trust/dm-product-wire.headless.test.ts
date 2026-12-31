/**
 * Headless product-wire DM proof — Gate B before Soft client.
 * Mirrors App: resolveSelfPubkey + attachTrustedPeerDmCarrier + mutual Accept
 * + subscribeTrustedPeerDmCarrier · Tauri-shaped bus path.
 * Soft L3 invent false · Pass invent false · ≠ readyForNativeOnlineSync invent.
 */

import { describe, expect, it } from "vitest";
import { createLabTrustPorts } from "../trust/lab-trust-ports";
import { isTrustedContactForDial, normalizePeerPubkey } from "../trust/ports";
import {
  attachTrustedPeerDmCarrier,
  subscribeTrustedPeerDmCarrier,
} from "./attach-trusted-peer-dm-carrier";
import { composeDmCarriers } from "./compose-dm-carrier";
import {
  createDmCarrierDeliverHomeEnvelope,
  subscribeDmCarrierTrustCrm,
} from "./dm-carrier-trust-crm";
import { createLabPrivateTrustHomePorts } from "./lab-private-trust-ports";
import { createTauriEventDmCarrier } from "./tauri-event-dm-carrier";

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

describe("DM product wire (headless · before Soft client)", () => {
  it("no dial trust · sendDm device-local only (pending · not published)", async () => {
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
      profileId: "dm-pw-a",
    });
    const trustB = createLabTrustPorts({
      selfPubkey: LAB_BOOT,
      resolveSelfPubkey: () => PUBKEY_B,
      profileId: "dm-pw-b",
    });
    // No upsert / Accept — A has no dial-trusted edge to B.
    expect(isTrustedContactForDial(
      (await trustA.listEdges()).find((e) => e.peerPubkey === PUBKEY_B)?.state,
    )).toBe(false);

    const homeABase = createLabPrivateTrustHomePorts({
      profileId: "dm-pw-a",
      preferPrivateDc: true,
    });
    homeABase.ensurePeerConversation?.(PUBKEY_B);

    const resolveTrust = (trust: typeof trustA) => async (peerId: string) => {
      const edges = await trust.listEdges();
      return edges.find((e) => normalizePeerPubkey(e.peerPubkey) === normalizePeerPubkey(peerId))
        ?.state ?? null;
    };

    const homeA = attachTrustedPeerDmCarrier({
      ports: homeABase,
      carrier: carrierA,
      resolveSelfPeerId: () => PUBKEY_A,
      resolvePeerTrustState: resolveTrust(trustA),
    });

    let bInbound = 0;
    const unsubB = subscribeTrustedPeerDmCarrier({
      carrier: carrierB,
      selfPeerId: PUBKEY_B,
      trustPorts: trustB,
      onTrustedInbound: async () => {
        bInbound += 1;
      },
    });

    try {
      const sent = await homeA.sendDm({
        conversationId: PUBKEY_B,
        body: "local only — no dial trust",
        carrier: "private_dc",
      });
      expect(sent.ok).toBe(true);
      expect(sent.deliveryStatus).toBe("pending");
      await tick();
      expect(bInbound).toBe(0);
    } finally {
      unsubB();
      carrierA.close();
      carrierB.close();
    }
  });

  it("Save on this device only · A publishes · B drops until Accept (no mutual)", async () => {
    const eventApi = createSharedTauriEventApi();
    const carrierA = composeDmCarriers([
      createTauriEventDmCarrier({ eventApi, forceEnable: true }),
    ])!;
    const carrierB = composeDmCarriers([
      createTauriEventDmCarrier({ eventApi, forceEnable: true }),
    ])!;
    expect(await carrierA.whenReady?.(2_000)).toBe(true);
    expect(await carrierB.whenReady?.(2_000)).toBe(true);

    const deliverA = createDmCarrierDeliverHomeEnvelope({
      carrier: carrierA,
      resolveFromPubkey: () => PUBKEY_A,
    });
    const trustA = createLabTrustPorts({
      selfPubkey: LAB_BOOT,
      resolveSelfPubkey: () => PUBKEY_A,
      deliverHomeEnvelope: deliverA,
      profileId: "dm-pw-save-a",
    });
    const trustB = createLabTrustPorts({
      selfPubkey: LAB_BOOT,
      resolveSelfPubkey: () => PUBKEY_B,
      profileId: "dm-pw-save-b",
    });
    const unsubCrmB = subscribeDmCarrierTrustCrm({
      carrier: carrierB,
      selfPeerId: PUBKEY_B,
      ingestPlaintext: async (plaintext) => {
        await trustB.ingestTrustInvitePlaintext?.(plaintext);
      },
    });

    // Save on this device → A trusted; lifecycle lands B pending (not dial-trusted).
    await trustA.upsertPeer({ peerPubkey: PUBKEY_B, state: "trusted" });
    await tick();
    expect(isTrustedContactForDial(
      (await trustA.listEdges()).find((e) => e.peerPubkey === PUBKEY_B)?.state,
    )).toBe(true);
    expect((await trustB.listEdges()).find((e) => e.peerPubkey === PUBKEY_A)?.state)
      .toBe("pending");
    expect(isTrustedContactForDial(
      (await trustB.listEdges()).find((e) => e.peerPubkey === PUBKEY_A)?.state,
    )).toBe(false);

    const homeABase = createLabPrivateTrustHomePorts({
      profileId: "dm-pw-save-a",
      preferPrivateDc: true,
    });
    const homeBBase = createLabPrivateTrustHomePorts({
      profileId: "dm-pw-save-b",
      preferPrivateDc: true,
    });
    homeABase.ensurePeerConversation?.(PUBKEY_B);

    const resolveTrust = (trust: typeof trustA) => async (peerId: string) => {
      const edges = await trust.listEdges();
      return edges.find((e) => normalizePeerPubkey(e.peerPubkey) === normalizePeerPubkey(peerId))
        ?.state ?? null;
    };

    const homeA = attachTrustedPeerDmCarrier({
      ports: homeABase,
      carrier: carrierA,
      resolveSelfPeerId: () => PUBKEY_A,
      resolvePeerTrustState: resolveTrust(trustA),
    });

    let bInbound = 0;
    const unsubDmB = subscribeTrustedPeerDmCarrier({
      carrier: carrierB,
      selfPeerId: PUBKEY_B,
      trustPorts: trustB,
      onTrustedInbound: async (message) => {
        bInbound += 1;
        await homeBBase.persistT3Inbound?.({
          conversationId: message.fromPeerId,
          peerPubkey: message.fromPeerId,
          envelope: message.body,
          eventId: message.clientMessageId,
        });
      },
    });

    try {
      const sent = await homeA.sendDm({
        conversationId: PUBKEY_B,
        body: "after Save only",
        carrier: "private_dc",
      });
      expect(sent.ok).toBe(true);
      // Sender dial-trusted → carrier publish; peer pending refuses ingest.
      expect(sent.deliveryStatus).toBe("accepted");
      await tick();
      expect(bInbound).toBe(0);
      const bThread = await homeBBase.listMessages(PUBKEY_A);
      expect(bThread.filter((row) => row.body === "after Save only")).toHaveLength(0);
    } finally {
      unsubDmB();
      unsubCrmB();
      carrierA.close();
      carrierB.close();
    }
  });

  it("mutual Accept · Tauri bus · A send → B inbound · deliveryStatus accepted", async () => {
    const eventApi = createSharedTauriEventApi();
    const carrierA = composeDmCarriers([
      createTauriEventDmCarrier({ eventApi, forceEnable: true }),
    ])!;
    const carrierB = composeDmCarriers([
      createTauriEventDmCarrier({ eventApi, forceEnable: true }),
    ])!;
    expect(await carrierA.whenReady?.(2_000)).toBe(true);
    expect(await carrierB.whenReady?.(2_000)).toBe(true);

    const deliverA = createDmCarrierDeliverHomeEnvelope({
      carrier: carrierA,
      resolveFromPubkey: () => PUBKEY_A,
    });
    const deliverB = createDmCarrierDeliverHomeEnvelope({
      carrier: carrierB,
      resolveFromPubkey: () => PUBKEY_B,
    });

    const trustA = createLabTrustPorts({
      selfPubkey: LAB_BOOT,
      resolveSelfPubkey: () => PUBKEY_A,
      deliverHomeEnvelope: deliverA,
      profileId: "dm-pw-mutual-a",
    });
    const trustB = createLabTrustPorts({
      selfPubkey: LAB_BOOT,
      resolveSelfPubkey: () => PUBKEY_B,
      deliverHomeEnvelope: deliverB,
      profileId: "dm-pw-mutual-b",
    });

    const unsubCrmA = subscribeDmCarrierTrustCrm({
      carrier: carrierA,
      selfPeerId: PUBKEY_A,
      ingestPlaintext: async (plaintext) => {
        await trustA.ingestTrustInvitePlaintext?.(plaintext);
      },
    });
    const unsubCrmB = subscribeDmCarrierTrustCrm({
      carrier: carrierB,
      selfPeerId: PUBKEY_B,
      ingestPlaintext: async (plaintext) => {
        await trustB.ingestTrustInvitePlaintext?.(plaintext);
      },
    });

    const homeABase = createLabPrivateTrustHomePorts({
      profileId: "dm-pw-mutual-a",
      preferPrivateDc: true,
    });
    const homeBBase = createLabPrivateTrustHomePorts({
      profileId: "dm-pw-mutual-b",
      preferPrivateDc: true,
    });
    homeABase.ensurePeerConversation?.(PUBKEY_B);
    homeBBase.ensurePeerConversation?.(PUBKEY_A);

    const resolveTrust = (trust: typeof trustA) => async (peerId: string) => {
      const edges = await trust.listEdges();
      return edges.find((e) => normalizePeerPubkey(e.peerPubkey) === normalizePeerPubkey(peerId))
        ?.state ?? null;
    };

    const homeA = attachTrustedPeerDmCarrier({
      ports: homeABase,
      carrier: carrierA,
      resolveSelfPeerId: () => PUBKEY_A,
      resolvePeerTrustState: resolveTrust(trustA),
    });
    const homeB = attachTrustedPeerDmCarrier({
      ports: homeBBase,
      carrier: carrierB,
      resolveSelfPeerId: () => PUBKEY_B,
      resolvePeerTrustState: resolveTrust(trustB),
    });

    const unsubDmB = subscribeTrustedPeerDmCarrier({
      carrier: carrierB,
      selfPeerId: PUBKEY_B,
      trustPorts: trustB,
      onTrustedInbound: async (message) => {
        await homeB.persistT3Inbound?.({
          conversationId: message.fromPeerId,
          peerPubkey: message.fromPeerId,
          envelope: message.body,
          eventId: message.clientMessageId,
        });
      },
    });

    try {
      const invite = await trustB.sendTrustRequest(PUBKEY_A);
      expect(invite.deliveryStatus).toBe("accepted");
      await tick();
      expect((await trustA.listEdges()).find((e) => e.peerPubkey === PUBKEY_B)?.state)
        .toBe("pending");

      const accept = await trustA.acceptTrustInvite(PUBKEY_B);
      expect(accept.deliveryStatus).toBe("accepted");
      await tick();
      expect(isTrustedContactForDial(
        (await trustA.listEdges()).find((e) => e.peerPubkey === PUBKEY_B)?.state,
      )).toBe(true);
      expect(isTrustedContactForDial(
        (await trustB.listEdges()).find((e) => e.peerPubkey === PUBKEY_A)?.state,
      )).toBe(true);

      const sent = await homeA.sendDm({
        conversationId: PUBKEY_B,
        body: "hello after mutual Accept",
        carrier: "private_dc",
      });
      expect(sent.ok).toBe(true);
      expect(sent.deliveryStatus).toBe("accepted");

      await waitFor(async () => {
        const thread = await homeB.listMessages(PUBKEY_A);
        return thread.some((row) => row.direction === "in" && row.body === "hello after mutual Accept");
      });

      const inbound = (await homeB.listMessages(PUBKEY_A))
        .filter((row) => row.direction === "in");
      expect(inbound.map((row) => row.body)).toContain("hello after mutual Accept");
    } finally {
      unsubDmB();
      unsubCrmA();
      unsubCrmB();
      carrierA.close();
      carrierB.close();
    }
  });
});
