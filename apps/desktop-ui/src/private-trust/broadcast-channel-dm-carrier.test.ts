/**
 * Shared DM carrier L1 · trusted-only ingest · ≠ Nostr auto-contact.
 */

import { describe, expect, it } from "vitest";
import {
  createBroadcastChannelDmCarrier,
  VITE_DM_CARRIER_SHARED_CHANNEL,
} from "./broadcast-channel-dm-carrier";
import {
  decodeDmCarrierMessage,
  encodeDmCarrierMessage,
} from "./dm-carrier-codec";
import { classifyInboundDmCarrier } from "./ingest-trusted-peer-dm";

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

const PEER_A = "aa".repeat(32);
const PEER_B = "bb".repeat(32);

describe("dm carrier codec + BroadcastChannel", () => {
  it("round-trips encode/decode", () => {
    const wire = encodeDmCarrierMessage({
      fromPeerId: PEER_A,
      toPeerId: PEER_B,
      body: "hello trusted",
      clientMessageId: "c1",
      sentAtUnixMs: 1_700_000_000_000,
    });
    const decoded = decodeDmCarrierMessage(wire);
    expect(decoded).toEqual({
      fromPeerId: PEER_A,
      toPeerId: PEER_B,
      body: "hello trusted",
      clientMessageId: "c1",
      sentAtUnixMs: 1_700_000_000_000,
    });
  });

  it("A publish reaches B on shared channel", () => {
    const { factoryA, factoryB } = createLinkedBroadcastPair();
    const a = createBroadcastChannelDmCarrier({ channelFactory: factoryA });
    const b = createBroadcastChannelDmCarrier({ channelFactory: factoryB });
    expect(a?.channelName).toBe(VITE_DM_CARRIER_SHARED_CHANNEL);
    expect(b?.channelName).toBe(a?.channelName);

    const seen: string[] = [];
    b!.subscribe((message) => {
      seen.push(message.body);
    });
    a!.publish({
      fromPeerId: PEER_A,
      toPeerId: PEER_B,
      body: "ping",
      clientMessageId: "m1",
      sentAtUnixMs: Date.now(),
    });
    expect(seen).toEqual(["ping"]);
    a!.close();
    b!.close();
  });

  it("ingest refuses stranger · accepts trusted", () => {
    const message = {
      fromPeerId: PEER_A,
      toPeerId: PEER_B,
      body: "hi",
      clientMessageId: "m2",
      sentAtUnixMs: Date.now(),
    };
    expect(classifyInboundDmCarrier({
      message,
      selfPeerId: PEER_B,
      fromPeerTrustState: "pending",
    }).ok).toBe(false);
    expect(classifyInboundDmCarrier({
      message,
      selfPeerId: PEER_B,
      fromPeerTrustState: null,
    }).ok).toBe(false);
    expect(classifyInboundDmCarrier({
      message,
      selfPeerId: PEER_B,
      fromPeerTrustState: "trusted",
    }).ok).toBe(true);
  });
});
