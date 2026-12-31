/**
 * Compose host + BroadcastChannel · dual-profile hitch when host deliver fails.
 * ≠ invent AV Pass · ≠ Soft L3.
 */

import { describe, expect, it } from "vitest";
import { composeVoiceSignalingPorts } from "./compose-voice-signaling";
import { createBroadcastChannelVoiceSignalingPort } from "./broadcast-channel-voice-signaling";
import { createDeliverVoiceSignalingPort } from "./deliver-voice-signaling";
import { createLinkedPeerConnectionPair } from "./stub-peer-connection";
import { createWebrtcVoicePorts } from "./webrtc-voice-ports";
import { encodeVoiceSignal } from "./voice-call-signal";
import type { RequestMediaStreamFn } from "./media-access";
import type { VoiceSignalMessage } from "./signaling";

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

const fakeStream = (tracks: MediaStreamTrack[]): MediaStream => {
  const audio = tracks.filter((t) => t.kind === "audio");
  const video = tracks.filter((t) => t.kind === "video");
  return {
    getTracks: () => [...tracks],
    getAudioTracks: () => audio,
    getVideoTracks: () => video,
    addTrack: (track: MediaStreamTrack) => {
      tracks.push(track);
    },
  } as unknown as MediaStream;
};

const fakeTrack = (kind: "audio" | "video", id: string): MediaStreamTrack => ({
  kind,
  id,
  stop: () => undefined,
} as unknown as MediaStreamTrack);

describe("composeVoiceSignalingPorts", () => {
  it("returns null when no backends", () => {
    expect(composeVoiceSignalingPorts([null, undefined])).toBeNull();
  });

  it("publishes to all backends and fans subscribe", () => {
    const seenHost: VoiceSignalMessage[] = [];
    const seenBc: VoiceSignalMessage[] = [];
    const host = createDeliverVoiceSignalingPort({
      deliver: async () => undefined,
    });
    host.subscribe((m) => seenHost.push(m));
    const { factoryA, factoryB } = createLinkedBroadcastPair();
    const bcA = createBroadcastChannelVoiceSignalingPort({ channelFactory: factoryA });
    const bcB = createBroadcastChannelVoiceSignalingPort({ channelFactory: factoryB });
    expect(bcA).not.toBeNull();
    expect(bcB).not.toBeNull();
    bcB!.subscribe((m) => seenBc.push(m));

    const composed = composeVoiceSignalingPorts([host, bcA]);
    expect(composed?.backends).toEqual(["host", "broadcast"]);

    const outer: VoiceSignalMessage[] = [];
    composed!.subscribe((m) => outer.push(m));

    composed!.publish({
      kind: "offer",
      callId: "c1",
      fromPeerId: "aa".repeat(32),
      toPeerId: "bb".repeat(32),
      sdp: "v=0",
      callType: "voice",
    });
    expect(seenBc.map((m) => m.kind)).toEqual(["offer"]);

    // host ingest path fans into composed listeners
    host.ingestPlaintext(encodeVoiceSignal({
      kind: "answer",
      callId: "c1",
      fromPeerId: "bb".repeat(32),
      toPeerId: "aa".repeat(32),
      sdp: "v=0",
    }));
    expect(outer.some((m) => m.kind === "answer")).toBe(true);
    composed!.close?.();
    bcB!.close();
    void seenHost;
  });

  it("hitch when host deliver fails and BroadcastChannel carries offer", async () => {
    const hostId = "aa".repeat(32);
    const joinerId = "bb".repeat(32);
    const failingHost = createDeliverVoiceSignalingPort({
      deliver: async () => {
        throw new Error("host_deliver_unreachable");
      },
    });
    const { factoryA, factoryB } = createLinkedBroadcastPair();
    const bcHost = createBroadcastChannelVoiceSignalingPort({
      profileId: "profile-a",
      channelFactory: factoryA,
    });
    const bcJoiner = createBroadcastChannelVoiceSignalingPort({
      profileId: "profile-b",
      channelFactory: factoryB,
    });
    const signalHost = composeVoiceSignalingPorts([failingHost, bcHost]);
    const signalJoiner = composeVoiceSignalingPorts([null, bcJoiner]);
    expect(signalHost).not.toBeNull();
    expect(signalJoiner).not.toBeNull();

    const pcs = createLinkedPeerConnectionPair();
    const requestStream: RequestMediaStreamFn = async ({ kind }) => {
      if (kind === "microphone") {
        return { ok: true, stream: fakeStream([fakeTrack("audio", `a-${Math.random()}`)]) };
      }
      return { ok: false, reasonCode: "not_found", errorName: null };
    };
    const mergeAvStreams = (audio: MediaStream, video: MediaStream) => (
      fakeStream([...audio.getAudioTracks(), ...video.getVideoTracks()])
    );

    const host = createWebrtcVoicePorts({
      requestStream,
      mergeAvStreams,
      createEmptyStream: () => fakeStream([]),
      createPeerConnection: pcs.host,
      signaling: signalHost!,
      selfPeerId: hostId,
      connectSettleMs: 5_000,
    });
    const joiner = createWebrtcVoicePorts({
      requestStream,
      mergeAvStreams,
      createEmptyStream: () => fakeStream([]),
      createPeerConnection: pcs.joiner,
      signaling: signalJoiner!,
      selfPeerId: joinerId,
      autoAnswerOffers: true,
      connectSettleMs: 5_000,
    });

    await host.startOutgoing({ peerId: joinerId, peerLabel: "Joiner" });
    await Promise.resolve();
    await Promise.resolve();
    await new Promise((r) => setTimeout(r, 30));

    expect(host.getStatus()?.hasRemoteMedia).toBe(true);
    expect(joiner.getStatus()?.hasRemoteMedia).toBe(true);

    await host.endCall();
    await joiner.endCall();
    signalHost!.close?.();
    signalJoiner!.close?.();
  });
});
