/**
 * Tauri event voice signaling L1 · cross-partition dual-profile · AV Pass invent false.
 */

import { describe, expect, it } from "vitest";
import { composeVoiceSignalingPorts } from "./compose-voice-signaling";
import { createBroadcastChannelVoiceSignalingPort } from "./broadcast-channel-voice-signaling";
import {
  createTauriEventVoiceSignalingPort,
  VOICE_SIGNAL_TAURI_EVENT,
} from "./tauri-event-voice-signaling";
import type { VoiceSignalMessage } from "./signaling";

const PEER_A = "aa".repeat(32);
const PEER_B = "bb".repeat(32);

const offer = (): VoiceSignalMessage => ({
  kind: "offer",
  callId: "call-1",
  fromPeerId: PEER_A,
  toPeerId: PEER_B,
  sdp: "v=0",
  callType: "video",
});

describe("tauri-event voice signaling + compose", () => {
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

    const a = createTauriEventVoiceSignalingPort({ eventApi: apiA, forceEnable: true })!;
    const b = createTauriEventVoiceSignalingPort({ eventApi: apiB, forceEnable: true })!;
    expect(a.channelName).toBe(VOICE_SIGNAL_TAURI_EVENT);
    expect(a.kind).toBe("tauri_event");

    await new Promise((resolve) => setTimeout(resolve, 0));

    const seen: VoiceSignalMessage[] = [];
    b.subscribe((message) => {
      seen.push(message);
    });

    a.publish(offer());

    await new Promise((resolve) => setTimeout(resolve, 10));
    expect(seen).toHaveLength(1);
    expect(seen[0]?.kind).toBe("offer");
    expect(seen[0]?.callId).toBe("call-1");
    a.close();
    b.close();
  });

  it("compose publishes to BC and Tauri · backends stamp tauri_event", async () => {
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

    const composedA = composeVoiceSignalingPorts([
      createBroadcastChannelVoiceSignalingPort({ channelFactory: (n) => make(n) }),
      createTauriEventVoiceSignalingPort({ eventApi, forceEnable: true }),
    ])!;
    const composedB = composeVoiceSignalingPorts([
      createBroadcastChannelVoiceSignalingPort({ channelFactory: (n) => make(n) }),
      createTauriEventVoiceSignalingPort({ eventApi, forceEnable: true }),
    ])!;

    await new Promise((resolve) => setTimeout(resolve, 0));

    const seen: string[] = [];
    composedB.subscribe((message) => {
      seen.push(message.callId);
    });

    composedA.publish(offer());

    await new Promise((resolve) => setTimeout(resolve, 10));
    // Both backends deliver → two fanouts into subscribe; callId still reaches B.
    expect(seen.length).toBeGreaterThanOrEqual(1);
    expect(seen[0]).toBe("call-1");
    expect(composedA.backends).toEqual(["broadcast", "tauri_event"]);

    composedA.close?.();
    composedB.close?.();
  });

  it("returns null when shell detect off and no inject", () => {
    expect(createTauriEventVoiceSignalingPort()).toBeNull();
  });
});
