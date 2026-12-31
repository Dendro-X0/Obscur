/**
 * Remaster dual: sealed T3 deliverHomeEnvelope + att-v1 wrap must not share
 * clientMessageId — composeDmCarriers dedupes and would drop plaintext att-v1.
 */
import { describe, expect, it } from "vitest";
import { attachTrustedPeerDmCarrier } from "./attach-trusted-peer-dm-carrier";
import { composeDmCarriers } from "./compose-dm-carrier";
import { createBroadcastChannelDmCarrier } from "./broadcast-channel-dm-carrier";
import { createLabPrivateTrustHomePorts } from "./lab-private-trust-ports";
import { decodeAttachmentWireV1 } from "./attachment-wire-v1";
import { normalizePeerPubkey } from "../trust/ports";

const PEER_A = "a".repeat(64);
const PEER_B = "b".repeat(64);

const createLinkedBroadcastPair = () => {
  const map = new Map<string, Set<(ev: MessageEvent) => void>>();
  const factory = (name: string) => {
    if (!map.has(name)) map.set(name, new Set());
    const listeners = map.get(name)!;
    return {
      name,
      postMessage: (data: unknown) => {
        for (const listener of [...listeners]) {
          listener({ data } as MessageEvent);
        }
      },
      addEventListener: (_type: string, listener: EventListener) => {
        listeners.add(listener as (ev: MessageEvent) => void);
      },
      removeEventListener: (_type: string, listener: EventListener) => {
        listeners.delete(listener as (ev: MessageEvent) => void);
      },
      close: () => {
        listeners.clear();
      },
    } as unknown as BroadcastChannel;
  };
  return {
    factoryA: factory,
    factoryB: factory,
  };
};

describe("att-v1 carrier id vs sealed T3 deliver", () => {
  it("plaintext att-v1 still lands when sealed already used home message id", async () => {
    const { factoryA, factoryB } = createLinkedBroadcastPair();
    const channelName = `att-id-proof-${Date.now().toString(36)}`;
    // Two broadcast backends → compose dedupe path (same as BC+Tauri).
    const carrierA = composeDmCarriers([
      createBroadcastChannelDmCarrier({ channelFactory: factoryA, channelName: `${channelName}-a1` }),
      createBroadcastChannelDmCarrier({ channelFactory: factoryA, channelName: `${channelName}-a2` }),
    ])!;
    const carrierB = composeDmCarriers([
      createBroadcastChannelDmCarrier({ channelFactory: factoryB, channelName: `${channelName}-a1` }),
      createBroadcastChannelDmCarrier({ channelFactory: factoryB, channelName: `${channelName}-a2` }),
    ])!;

    const homeABase = createLabPrivateTrustHomePorts({
      profileId: "att-id-a",
      preferPrivateDc: true,
      persistResidue: false,
    });
    const homeBBase = createLabPrivateTrustHomePorts({
      profileId: "att-id-b",
      preferPrivateDc: true,
      persistResidue: false,
    });
    homeABase.ensurePeerConversation?.(PEER_B);
    homeBBase.ensurePeerConversation?.(PEER_A);
    homeABase.setProtocolId("private_dc");

    const homeId = "home-ack-shared-id";
    // Simulate remasterLabTrustDeliver: sealed publish under home ACK id first.
    await carrierA.publish({
      fromPeerId: PEER_A,
      toPeerId: PEER_B,
      body: Buffer.from("sealed-t3-not-att-v1").toString("base64"),
      clientMessageId: homeId,
      sentAtUnixMs: Date.now(),
    });

    const inbound: string[] = [];
    const unsubB = carrierB.subscribe((message) => {
      if (normalizePeerPubkey(message.toPeerId) !== normalizePeerPubkey(PEER_B)) return;
      inbound.push(message.body);
      void homeBBase.persistT3Inbound?.({
        conversationId: message.fromPeerId,
        peerPubkey: message.fromPeerId,
        envelope: message.body,
        eventId: message.clientMessageId,
      });
    });

    // Lab base returns ok with messageId — wrap must publish att-* distinct id.
    const baseSend = homeABase.sendQuarantineAttachment!;
    const ports = {
      ...homeABase,
      sendQuarantineAttachment: async (
        params: Parameters<NonNullable<typeof homeABase.sendQuarantineAttachment>>[0],
      ) => {
        const result = await baseSend(params);
        return { ...result, messageId: homeId, ok: true as const, deliveryStatus: "accepted" as const };
      },
    };

    const homeA = attachTrustedPeerDmCarrier({
      ports,
      carrier: carrierA,
      selfPeerId: PEER_A,
      resolvePeerTrustState: async () => "trusted",
    });

    const attachment = {
      quarantineItemId: "ab".repeat(32),
      fileName: "dedupe-proof.png",
      mimeType: "image/png",
      contentAvailabilityState: "available" as const,
      byteLength: 12,
    };
    const sent = await homeA.sendQuarantineAttachment!({
      conversationId: PEER_B,
      attachment,
      carrier: "private_dc",
    });
    expect(sent.ok).toBe(true);

    // Wait for att-v1 plaintext (must not be deduped away).
    const deadline = Date.now() + 2_000;
    while (Date.now() < deadline) {
      if (inbound.some((body) => decodeAttachmentWireV1(body)?.fileName === "dedupe-proof.png")) {
        break;
      }
      await new Promise((r) => setTimeout(r, 20));
    }

    const attBodies = inbound.filter((body) => decodeAttachmentWireV1(body));
    expect(attBodies.length).toBeGreaterThanOrEqual(1);
    expect(decodeAttachmentWireV1(attBodies[0]!)?.fileName).toBe("dedupe-proof.png");

    unsubB();
    carrierA.close();
    carrierB.close();
  });
});
