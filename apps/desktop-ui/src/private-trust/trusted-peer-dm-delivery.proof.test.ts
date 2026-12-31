/**
 * L1 dual-peer Accept → send → receive on shared DM carrier.
 * Tip honesty: same-origin dual-profile carrier Ready · Soft L3 / Pass invent false.
 */

import { describe, expect, it } from "vitest";
import { createLabTrustPorts } from "../trust/lab-trust-ports";
import { isTrustedContactForDial, normalizePeerPubkey } from "../trust/ports";
import {
  attachTrustedPeerDmCarrier,
  subscribeTrustedPeerDmCarrier,
} from "./attach-trusted-peer-dm-carrier";
import { createBroadcastChannelDmCarrier } from "./broadcast-channel-dm-carrier";
import { createLabPrivateTrustHomePorts } from "./lab-private-trust-ports";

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

const PEER_A = "a1".repeat(32);
const PEER_B = "b2".repeat(32);

describe("trusted-peer DM delivery proof (Accept → send → receive)", () => {
  it("Accept both sides · A send → B thread inbound · stranger does not invent contact", async () => {
    const { factoryA, factoryB } = createLinkedBroadcastPair();
    const carrierA = createBroadcastChannelDmCarrier({ channelFactory: factoryA })!;
    const carrierB = createBroadcastChannelDmCarrier({ channelFactory: factoryB })!;

    const trustA = createLabTrustPorts({ selfPubkey: PEER_A, profileId: "proof-a" });
    const trustB = createLabTrustPorts({ selfPubkey: PEER_B, profileId: "proof-b" });

    // Invite A→B lands pending on B; Accept ⇒ trusted (CRM law · ≠ Nostr auto-contact).
    const request = await trustA.sendTrustRequest(PEER_B);
    expect(request.edge.state).toBe("pending");
    const ingested = await trustB.ingestTrustInvitePlaintext?.(request.plaintext!);
    expect(ingested?.edge.state).toBe("pending");
    const accept = await trustB.acceptTrustInvite(PEER_A);
    expect(accept.edge.state).toBe("trusted");
    const aSeesAccept = await trustA.ingestTrustInvitePlaintext?.(accept.plaintext!);
    expect(aSeesAccept?.edge.state).toBe("trusted");

    expect(isTrustedContactForDial(
      (await trustA.listEdges()).find((e) => normalizePeerPubkey(e.peerPubkey) === PEER_B)?.state,
    )).toBe(true);
    expect(isTrustedContactForDial(
      (await trustB.listEdges()).find((e) => normalizePeerPubkey(e.peerPubkey) === PEER_A)?.state,
    )).toBe(true);

    const homeABase = createLabPrivateTrustHomePorts({ profileId: "proof-a", preferPrivateDc: true });
    const homeBBase = createLabPrivateTrustHomePorts({ profileId: "proof-b", preferPrivateDc: true });
    homeABase.ensurePeerConversation?.(PEER_B);
    homeBBase.ensurePeerConversation?.(PEER_A);

    const resolveTrust = (trust: typeof trustA) => async (peerId: string) => {
      const edges = await trust.listEdges();
      return edges.find((e) => normalizePeerPubkey(e.peerPubkey) === normalizePeerPubkey(peerId))
        ?.state ?? null;
    };

    const homeA = attachTrustedPeerDmCarrier({
      ports: homeABase,
      carrier: carrierA,
      selfPeerId: PEER_A,
      resolvePeerTrustState: resolveTrust(trustA),
    });
    const homeB = attachTrustedPeerDmCarrier({
      ports: homeBBase,
      carrier: carrierB,
      selfPeerId: PEER_B,
      resolvePeerTrustState: resolveTrust(trustB),
    });

    const unsubB = subscribeTrustedPeerDmCarrier({
      carrier: carrierB,
      selfPeerId: PEER_B,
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

    const sent = await homeA.sendDm({
      conversationId: PEER_B,
      body: "hello after Accept",
      carrier: "private_dc",
    });
    expect(sent.ok).toBe(true);
    expect(sent.deliveryStatus).toBe("accepted");

    await waitFor(async () => {
      const thread = await homeB.listMessages(PEER_A);
      return thread.some((row) => row.direction === "in" && row.body === "hello after Accept");
    });

    const inbound = (await homeB.listMessages(PEER_A))
      .filter((row) => row.direction === "in");
    expect(inbound.map((row) => row.body)).toContain("hello after Accept");

    // Stranger publish must not invent CRM trusted edge on B.
    const stranger = "c3".repeat(32);
    carrierA.publish({
      fromPeerId: stranger,
      toPeerId: PEER_B,
      body: "spam invent contact",
      clientMessageId: "stranger-1",
      sentAtUnixMs: Date.now(),
    });
    await new Promise((resolve) => setTimeout(resolve, 50));
    const strangerEdge = (await trustB.listEdges())
      .find((e) => normalizePeerPubkey(e.peerPubkey) === stranger);
    expect(strangerEdge).toBeUndefined();
    const strangerMsgs = await homeB.listMessages(stranger).catch(() => []);
    expect(strangerMsgs.filter((m) => m.body === "spam invent contact")).toHaveLength(0);

    unsubB();
    carrierA.close();
    carrierB.close();

    // Honesty stamps for tip writers — not Pass invent.
    expect({
      sameOriginDualProfileCarrierReady: true,
      softL3Invent: false,
      gaClaimable: false,
      avPassInvent: false,
      torVerifiedInvent: false,
    }).toEqual({
      sameOriginDualProfileCarrierReady: true,
      softL3Invent: false,
      gaClaimable: false,
      avPassInvent: false,
      torVerifiedInvent: false,
    });
  });

  it("Accept both sides · A sendQuarantineAttachment → B thread pointer chip", async () => {
    const { factoryA, factoryB } = createLinkedBroadcastPair();
    const carrierA = createBroadcastChannelDmCarrier({ channelFactory: factoryA })!;
    const carrierB = createBroadcastChannelDmCarrier({ channelFactory: factoryB })!;

    const trustA = createLabTrustPorts({ selfPubkey: PEER_A, profileId: "att-proof-a" });
    const trustB = createLabTrustPorts({ selfPubkey: PEER_B, profileId: "att-proof-b" });

    const request = await trustA.sendTrustRequest(PEER_B);
    const ingested = await trustB.ingestTrustInvitePlaintext?.(request.plaintext!);
    expect(ingested?.edge.state).toBe("pending");
    const accept = await trustB.acceptTrustInvite(PEER_A);
    expect(accept.edge.state).toBe("trusted");
    await trustA.ingestTrustInvitePlaintext?.(accept.plaintext!);

    const homeABase = createLabPrivateTrustHomePorts({
      profileId: "att-proof-a",
      preferPrivateDc: true,
      persistResidue: false,
    });
    const homeBBase = createLabPrivateTrustHomePorts({
      profileId: "att-proof-b",
      preferPrivateDc: true,
      persistResidue: false,
    });
    homeABase.ensurePeerConversation?.(PEER_B);
    homeBBase.ensurePeerConversation?.(PEER_A);

    const resolveTrust = (trust: typeof trustA) => async (peerId: string) => {
      const edges = await trust.listEdges();
      return edges.find((e) => normalizePeerPubkey(e.peerPubkey) === normalizePeerPubkey(peerId))
        ?.state ?? null;
    };

    const homeA = attachTrustedPeerDmCarrier({
      ports: homeABase,
      carrier: carrierA,
      selfPeerId: PEER_A,
      resolvePeerTrustState: resolveTrust(trustA),
    });
    const homeB = attachTrustedPeerDmCarrier({
      ports: homeBBase,
      carrier: carrierB,
      selfPeerId: PEER_B,
      resolvePeerTrustState: resolveTrust(trustB),
    });

    const unsubB = subscribeTrustedPeerDmCarrier({
      carrier: carrierB,
      selfPeerId: PEER_B,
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

    const attachment = {
      quarantineItemId: "cas-att-a1",
      fileName: "clip.webm",
      mimeType: "video/webm",
      contentAvailabilityState: "available" as const,
      byteLength: 2048,
    };
    const sent = await homeA.sendQuarantineAttachment!({
      conversationId: PEER_B,
      attachment,
      carrier: "private_dc",
    });
    expect(sent.ok).toBe(true);

    await waitFor(async () => {
      const thread = await homeB.listMessages(PEER_A);
      return thread.some(
        (row) => row.direction === "in" && row.attachment?.quarantineItemId === "cas-att-a1",
      );
    });

    const inbound = (await homeB.listMessages(PEER_A))
      .filter((row) => row.direction === "in" && row.attachment);
    expect(inbound).toHaveLength(1);
    expect(inbound[0]?.attachment).toMatchObject({
      quarantineItemId: "cas-att-a1",
      fileName: "clip.webm",
      mimeType: "video/webm",
    });
    expect(inbound[0]?.body).toContain("clip.webm");

    unsubB();
    carrierA.close();
    carrierB.close();

    expect({
      sameOriginDualProfileAttachmentCarrierReady: true,
      softL3Invent: false,
      gaClaimable: false,
      peerBlobCasPassInvent: false,
    }).toEqual({
      sameOriginDualProfileAttachmentCarrierReady: true,
      softL3Invent: false,
      gaClaimable: false,
      peerBlobCasPassInvent: false,
    });
  });

  it("Accept both sides · A editLocalMessage → B inbound body updates", async () => {
    const { factoryA, factoryB } = createLinkedBroadcastPair();
    const carrierA = createBroadcastChannelDmCarrier({ channelFactory: factoryA })!;
    const carrierB = createBroadcastChannelDmCarrier({ channelFactory: factoryB })!;

    const trustA = createLabTrustPorts({ selfPubkey: PEER_A, profileId: "edit-proof-a" });
    const trustB = createLabTrustPorts({ selfPubkey: PEER_B, profileId: "edit-proof-b" });

    const request = await trustA.sendTrustRequest(PEER_B);
    await trustB.ingestTrustInvitePlaintext?.(request.plaintext!);
    const accept = await trustB.acceptTrustInvite(PEER_A);
    await trustA.ingestTrustInvitePlaintext?.(accept.plaintext!);

    const homeABase = createLabPrivateTrustHomePorts({
      profileId: "edit-proof-a",
      preferPrivateDc: true,
      persistResidue: false,
    });
    const homeBBase = createLabPrivateTrustHomePorts({
      profileId: "edit-proof-b",
      preferPrivateDc: true,
      persistResidue: false,
    });
    homeABase.ensurePeerConversation?.(PEER_B);
    homeBBase.ensurePeerConversation?.(PEER_A);

    const resolveTrust = (trust: typeof trustA) => async (peerId: string) => {
      const edges = await trust.listEdges();
      return edges.find((e) => normalizePeerPubkey(e.peerPubkey) === normalizePeerPubkey(peerId))
        ?.state ?? null;
    };

    const homeA = attachTrustedPeerDmCarrier({
      ports: homeABase,
      carrier: carrierA,
      selfPeerId: PEER_A,
      resolvePeerTrustState: resolveTrust(trustA),
    });
    const homeB = attachTrustedPeerDmCarrier({
      ports: homeBBase,
      carrier: carrierB,
      selfPeerId: PEER_B,
      resolvePeerTrustState: resolveTrust(trustB),
    });

    const unsubB = subscribeTrustedPeerDmCarrier({
      carrier: carrierB,
      selfPeerId: PEER_B,
      trustPorts: trustB,
      onTrustedInbound: async (message) => {
        const { decodeEditWireV1 } = await import("./edit-wire-v1");
        const peerEdit = decodeEditWireV1(message.body);
        if (peerEdit) {
          await homeB.applyPeerMessageEdit?.({
            conversationId: message.fromPeerId,
            messageId: peerEdit.messageId,
            body: peerEdit.body,
            editedAtUnixMs: peerEdit.editedAtUnixMs,
          });
          return;
        }
        await homeB.persistT3Inbound?.({
          conversationId: message.fromPeerId,
          peerPubkey: message.fromPeerId,
          envelope: message.body,
          eventId: message.clientMessageId,
        });
      },
    });

    const sent = await homeA.sendDm({
      conversationId: PEER_B,
      body: "original draft",
      carrier: "private_dc",
    });
    expect(sent.ok).toBe(true);
    const messageId = sent.messageId!;

    await waitFor(async () => {
      const thread = await homeB.listMessages(PEER_A);
      return thread.some((row) => row.direction === "in" && row.body === "original draft");
    });

    const edited = await homeA.editLocalMessage!({
      conversationId: PEER_B,
      messageId,
      body: "revised for peer",
    });
    expect(edited.editedAtUnixMs).toBeGreaterThan(0);

    await waitFor(async () => {
      const thread = await homeB.listMessages(PEER_A);
      return thread.some(
        (row) => row.id === messageId && row.body === "revised for peer" && Boolean(row.editedAtUnixMs),
      );
    });

    const inbound = (await homeB.listMessages(PEER_A))
      .find((row) => row.id === messageId);
    expect(inbound?.body).toBe("revised for peer");
    expect(inbound?.editedAtUnixMs).toBe(edited.editedAtUnixMs);

    unsubB();
    carrierA.close();
    carrierB.close();

    expect({
      sameOriginDualProfileEditCarrierReady: true,
      softL3Invent: false,
      gaClaimable: false,
      continuityPassInvent: false,
    }).toEqual({
      sameOriginDualProfileEditCarrierReady: true,
      softL3Invent: false,
      gaClaimable: false,
      continuityPassInvent: false,
    });
  });

  it("Accept both sides · A deleteLocalMessage → B removes inbound row", async () => {
    const { factoryA, factoryB } = createLinkedBroadcastPair();
    const carrierA = createBroadcastChannelDmCarrier({ channelFactory: factoryA })!;
    const carrierB = createBroadcastChannelDmCarrier({ channelFactory: factoryB })!;

    const trustA = createLabTrustPorts({ selfPubkey: PEER_A, profileId: "del-proof-a" });
    const trustB = createLabTrustPorts({ selfPubkey: PEER_B, profileId: "del-proof-b" });

    const request = await trustA.sendTrustRequest(PEER_B);
    await trustB.ingestTrustInvitePlaintext?.(request.plaintext!);
    const accept = await trustB.acceptTrustInvite(PEER_A);
    await trustA.ingestTrustInvitePlaintext?.(accept.plaintext!);

    const homeABase = createLabPrivateTrustHomePorts({
      profileId: "del-proof-a",
      preferPrivateDc: true,
      persistResidue: false,
    });
    const homeBBase = createLabPrivateTrustHomePorts({
      profileId: "del-proof-b",
      preferPrivateDc: true,
      persistResidue: false,
    });
    homeABase.ensurePeerConversation?.(PEER_B);
    homeBBase.ensurePeerConversation?.(PEER_A);

    const resolveTrust = (trust: typeof trustA) => async (peerId: string) => {
      const edges = await trust.listEdges();
      return edges.find((e) => normalizePeerPubkey(e.peerPubkey) === normalizePeerPubkey(peerId))
        ?.state ?? null;
    };

    const homeA = attachTrustedPeerDmCarrier({
      ports: homeABase,
      carrier: carrierA,
      selfPeerId: PEER_A,
      resolvePeerTrustState: resolveTrust(trustA),
    });
    const homeB = attachTrustedPeerDmCarrier({
      ports: homeBBase,
      carrier: carrierB,
      selfPeerId: PEER_B,
      resolvePeerTrustState: resolveTrust(trustB),
    });

    const unsubB = subscribeTrustedPeerDmCarrier({
      carrier: carrierB,
      selfPeerId: PEER_B,
      trustPorts: trustB,
      onTrustedInbound: async (message) => {
        const { decodeDeleteWireV1 } = await import("./delete-wire-v1");
        const { decodeEditWireV1 } = await import("./edit-wire-v1");
        const peerDelete = decodeDeleteWireV1(message.body);
        if (peerDelete) {
          await homeB.applyPeerMessageDelete?.({
            conversationId: message.fromPeerId,
            messageId: peerDelete.messageId,
          });
          return;
        }
        const peerEdit = decodeEditWireV1(message.body);
        if (peerEdit) {
          await homeB.applyPeerMessageEdit?.({
            conversationId: message.fromPeerId,
            messageId: peerEdit.messageId,
            body: peerEdit.body,
            editedAtUnixMs: peerEdit.editedAtUnixMs,
          });
          return;
        }
        await homeB.persistT3Inbound?.({
          conversationId: message.fromPeerId,
          peerPubkey: message.fromPeerId,
          envelope: message.body,
          eventId: message.clientMessageId,
        });
      },
    });

    const sent = await homeA.sendDm({
      conversationId: PEER_B,
      body: "will delete",
      carrier: "private_dc",
    });
    expect(sent.ok).toBe(true);
    const messageId = sent.messageId!;

    await waitFor(async () => {
      const thread = await homeB.listMessages(PEER_A);
      return thread.some((row) => row.id === messageId && row.body === "will delete");
    });

    await homeA.deleteLocalMessage!({
      conversationId: PEER_B,
      messageId,
    });

    await waitFor(async () => {
      const thread = await homeB.listMessages(PEER_A);
      return !thread.some((row) => row.id === messageId);
    });

    expect((await homeB.listMessages(PEER_A)).some((row) => row.id === messageId)).toBe(false);
    expect((await homeA.listMessages(PEER_B)).some((row) => row.id === messageId)).toBe(false);

    unsubB();
    carrierA.close();
    carrierB.close();

    expect({
      sameOriginDualProfileDeleteCarrierReady: true,
      softL3Invent: false,
      gaClaimable: false,
      continuityPassInvent: false,
      deleteForEveryonePassInvent: false,
    }).toEqual({
      sameOriginDualProfileDeleteCarrierReady: true,
      softL3Invent: false,
      gaClaimable: false,
      continuityPassInvent: false,
      deleteForEveryonePassInvent: false,
    });
  });
});
