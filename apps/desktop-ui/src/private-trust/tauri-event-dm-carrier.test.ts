/**
 * Tauri event DM carrier L1 · cross-partition dual-profile · Soft L3 invent false.
 */

import { describe, expect, it } from "vitest";
import { composeDmCarriers } from "./compose-dm-carrier";
import { createBroadcastChannelDmCarrier } from "./broadcast-channel-dm-carrier";
import {
  createTauriEventDmCarrier,
  DM_CARRIER_TAURI_EVENT,
} from "./tauri-event-dm-carrier";
import { encodeDmCarrierMessage } from "./dm-carrier-codec";

const PEER_A = "aa".repeat(32);
const PEER_B = "bb".repeat(32);

describe("tauri-event DM carrier + compose", () => {
  it("A emit reaches B listen across fake Tauri event bus", async () => {
    const handlers = new Set<(event: { payload: unknown }) => void>();
    const apiA = {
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
    const apiB = {
      emit: apiA.emit,
      listen: apiA.listen,
    };

    const a = createTauriEventDmCarrier({ eventApi: apiA, forceEnable: true })!;
    const b = createTauriEventDmCarrier({ eventApi: apiB, forceEnable: true })!;
    expect(a.channelName).toBe(DM_CARRIER_TAURI_EVENT);

    expect(await a.whenReady?.(2_000)).toBe(true);
    expect(await b.whenReady?.(2_000)).toBe(true);

    const seen: string[] = [];
    b.subscribe((message) => {
      seen.push(message.body);
    });

    await a.publish({
      fromPeerId: PEER_A,
      toPeerId: PEER_B,
      body: "cross-partition ping",
      clientMessageId: "t1",
      sentAtUnixMs: Date.now(),
    });

    await new Promise((resolve) => setTimeout(resolve, 10));
    expect(seen).toEqual(["cross-partition ping"]);
    a.close();
    b.close();
  });

  it("compose publishes to both BC and Tauri backends", async () => {
    type FakeChannel = BroadcastChannel & {
      _listeners: Set<(event: MessageEvent) => void>;
    };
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

    const composedA = composeDmCarriers([
      createBroadcastChannelDmCarrier({ channelFactory: (n) => make(n) }),
      createTauriEventDmCarrier({ eventApi, forceEnable: true }),
    ])!;
    const composedB = composeDmCarriers([
      createBroadcastChannelDmCarrier({ channelFactory: (n) => make(n) }),
      createTauriEventDmCarrier({ eventApi, forceEnable: true }),
    ])!;

    await new Promise((resolve) => setTimeout(resolve, 0));

    const seen: string[] = [];
    composedB.subscribe((message) => {
      seen.push(message.body);
    });

    composedA.publish({
      fromPeerId: PEER_A,
      toPeerId: PEER_B,
      body: "composed",
      clientMessageId: "c1",
      sentAtUnixMs: Date.now(),
    });

    await new Promise((resolve) => setTimeout(resolve, 10));
    // Deduped once even if both backends deliver
    expect(seen).toEqual(["composed"]);
    expect(composedA.backends).toEqual(["broadcast", "tauri_event"]);

    // Sanity: codec used by Tauri path
    expect(encodeDmCarrierMessage({
      fromPeerId: PEER_A,
      toPeerId: PEER_B,
      body: "x",
      clientMessageId: "id",
      sentAtUnixMs: 1,
    }).startsWith("obscur.dm.carrier.v1:")).toBe(true);

    composedA.close();
    composedB.close();
  });
});
