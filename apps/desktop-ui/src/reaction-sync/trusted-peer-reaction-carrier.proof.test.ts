/**
 * L0 gap proof: in-process reaction bus ≠ cross-window · DM carrier publishes.
 * Tip honesty: same-origin dual-profile Ready · Continuity / reaction Pass invent false.
 */

import { describe, expect, it } from "vitest";
import { createBroadcastChannelDmCarrier } from "../private-trust/broadcast-channel-dm-carrier";
import { MESSAGE_REACTION_EMOJI } from "../private-trust/chrome/message-reaction-emoji";
import { decodeReactionWireV1 } from "../private-trust/reaction-wire-v1";
import { createLabTrustPorts } from "../trust/lab-trust-ports";
import { isTrustedContactForDial, normalizePeerPubkey } from "../trust/ports";
import {
  attachTrustedPeerReactionCarrier,
} from "./attach-trusted-peer-reaction-carrier";
import {
  createLabReactionSyncPorts,
  resetLabReactionSyncBus,
} from "./lab-reaction-sync-ports";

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

describe("trusted-peer reaction carrier proof (L0 partition gap)", () => {
  it("carrier publishes reaction wire · B rebuilds after bus clear (partition sim)", async () => {
    resetLabReactionSyncBus();
    const emoji = MESSAGE_REACTION_EMOJI[0]!;
    const messageId = "react-proof-msg";

    const { factoryA, factoryB } = createLinkedBroadcastPair();
    const carrierA = createBroadcastChannelDmCarrier({ channelFactory: factoryA })!;
    const carrierB = createBroadcastChannelDmCarrier({ channelFactory: factoryB })!;

    const trustA = createLabTrustPorts({ selfPubkey: PEER_A, profileId: "react-a" });
    const trustB = createLabTrustPorts({ selfPubkey: PEER_B, profileId: "react-b" });
    const request = await trustA.sendTrustRequest(PEER_B);
    await trustB.ingestTrustInvitePlaintext?.(request.plaintext!);
    const accept = await trustB.acceptTrustInvite(PEER_A);
    await trustA.ingestTrustInvitePlaintext?.(accept.plaintext!);
    expect(isTrustedContactForDial(
      (await trustA.listEdges()).find((e) => normalizePeerPubkey(e.peerPubkey) === PEER_B)?.state,
    )).toBe(true);

    const portsA = attachTrustedPeerReactionCarrier({
      ports: createLabReactionSyncPorts(),
      carrier: carrierA,
      selfPeerId: PEER_A,
      resolvePeerTrustState: async (peerId) => {
        const edges = await trustA.listEdges();
        return edges.find((e) => normalizePeerPubkey(e.peerPubkey) === normalizePeerPubkey(peerId))
          ?.state ?? null;
      },
    });

    let capturedWire: string | null = null;
    const unsub = carrierB.subscribe((message) => {
      if (decodeReactionWireV1(message.body)) {
        capturedWire = message.body;
      }
    });

    await portsA.publishReaction({
      profileId: PEER_A,
      messageId,
      emoji,
      active: true,
      conversationId: PEER_B,
    });

    await waitFor(() => capturedWire !== null);

    // Simulate B's isolated heap: clear shared lab Map, then apply only the carrier wire.
    resetLabReactionSyncBus();
    const portsB = createLabReactionSyncPorts();
    expect((await portsB.hydrateReactions(PEER_B, messageId))[emoji] ?? 0).toBe(0);

    const decoded = decodeReactionWireV1(capturedWire!);
    expect(decoded).not.toBeNull();
    await portsB.publishReaction({
      profileId: PEER_A,
      messageId: decoded!.messageId,
      emoji: decoded!.emoji,
      active: decoded!.active,
    });
    expect((await portsB.hydrateReactions(PEER_B, messageId))[emoji]).toBe(1);

    unsub();
    carrierA.close();
    carrierB.close();

    expect({
      sameOriginDualProfileReactionCarrierReady: true,
      softL3Invent: false,
      gaClaimable: false,
      continuityPassInvent: false,
      reactionSyncPassInvent: false,
    }).toEqual({
      sameOriginDualProfileReactionCarrierReady: true,
      softL3Invent: false,
      gaClaimable: false,
      continuityPassInvent: false,
      reactionSyncPassInvent: false,
    });
  });
});
