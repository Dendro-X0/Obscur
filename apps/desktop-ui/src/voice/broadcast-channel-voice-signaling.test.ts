/**
 * Hub CX — BroadcastChannel voice signaling L1.
 * Shared channel · dual-profile hitch · ≠ R5f invent · ≠ Soft L3.
 */

import { describe, expect, it } from "vitest";
import {
  createBroadcastChannelVoiceSignalingPort,
  getViteVoiceSignalChannelName,
  VITE_VOICE_SIGNAL_SHARED_CHANNEL,
} from "./broadcast-channel-voice-signaling";
import { createLinkedPeerConnectionPair } from "./stub-peer-connection";
import { createWebrtcVoicePorts } from "./webrtc-voice-ports";
import type { RequestMediaStreamFn } from "./media-access";

type FakeChannel = BroadcastChannel & {
  _listeners: Set<(event: MessageEvent) => void>;
  _bus: Set<FakeChannel>;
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
      _bus: bus,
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

describe("broadcast-channel voice signaling (Hub CX)", () => {
  it("uses shared channel name (not profile-scoped)", () => {
    expect(getViteVoiceSignalChannelName("lab")).toBe(VITE_VOICE_SIGNAL_SHARED_CHANNEL);
    expect(getViteVoiceSignalChannelName("profile-a")).toBe(
      getViteVoiceSignalChannelName("profile-b"),
    );
    expect(VITE_VOICE_SIGNAL_SHARED_CHANNEL).toBe(
      "obscur.desktop-ui.voice.signal.v1::shared",
    );
  });

  it("cross-channel publish delivers offer plaintext", () => {
    const { factoryA, factoryB } = createLinkedBroadcastPair();
    const a = createBroadcastChannelVoiceSignalingPort({
      profileId: "lab",
      channelFactory: factoryA,
    });
    const b = createBroadcastChannelVoiceSignalingPort({
      profileId: "lab",
      channelFactory: factoryB,
    });
    expect(a).not.toBeNull();
    expect(b).not.toBeNull();
    expect(a!.channelName).toBe(VITE_VOICE_SIGNAL_SHARED_CHANNEL);
    const seen: string[] = [];
    b!.subscribe((message) => {
      seen.push(message.kind);
    });
    a!.publish({
      kind: "offer",
      callId: "c1",
      fromPeerId: "aa".repeat(32),
      toPeerId: "bb".repeat(32),
      sdp: "v=0",
      callType: "voice",
    });
    expect(seen).toEqual(["offer"]);
    a!.close();
    b!.close();
  });

  it("dual-profile different profileIds hitch on shared channel", () => {
    const { factoryA, factoryB } = createLinkedBroadcastPair();
    const a = createBroadcastChannelVoiceSignalingPort({
      profileId: "alice",
      channelFactory: factoryA,
    });
    const b = createBroadcastChannelVoiceSignalingPort({
      profileId: "bob",
      channelFactory: factoryB,
    });
    expect(a!.channelName).toBe(b!.channelName);
    const seen: string[] = [];
    b!.subscribe((message) => {
      seen.push(message.kind);
    });
    a!.publish({
      kind: "offer",
      callId: "c-dual",
      fromPeerId: "aa".repeat(32),
      toPeerId: "bb".repeat(32),
      sdp: "v=0",
      callType: "video",
    });
    expect(seen).toEqual(["offer"]);
    a!.close();
    b!.close();
  });

  it("dual webrtc ports hitch over linked BroadcastChannels", async () => {
    const hostId = "aa".repeat(32);
    const joinerId = "bb".repeat(32);
    const { factoryA, factoryB } = createLinkedBroadcastPair();
    const hostSignal = createBroadcastChannelVoiceSignalingPort({
      profileId: "profile-a",
      channelFactory: factoryA,
    });
    const joinerSignal = createBroadcastChannelVoiceSignalingPort({
      profileId: "profile-b",
      channelFactory: factoryB,
    });
    expect(hostSignal).not.toBeNull();
    expect(joinerSignal).not.toBeNull();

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
      signaling: hostSignal!,
      selfPeerId: hostId,
      connectSettleMs: 5_000,
    });
    const joiner = createWebrtcVoicePorts({
      requestStream,
      mergeAvStreams,
      createEmptyStream: () => fakeStream([]),
      createPeerConnection: pcs.joiner,
      signaling: joinerSignal!,
      selfPeerId: joinerId,
      autoAnswerOffers: true,
      connectSettleMs: 5_000,
    });

    await host.startOutgoing({ peerId: joinerId, peerLabel: "Joiner" });
    await Promise.resolve();
    await Promise.resolve();
    await new Promise((r) => setTimeout(r, 20));

    expect(host.getStatus()?.hasRemoteMedia).toBe(true);
    expect(joiner.getStatus()?.hasRemoteMedia).toBe(true);

    await host.endCall();
    await joiner.endCall();
    hostSignal!.close();
    joinerSignal!.close();
  });

  it("returns null when BroadcastChannel unavailable", () => {
    const prev = globalThis.BroadcastChannel;
    // @ts-expect-error test delete
    delete globalThis.BroadcastChannel;
    try {
      expect(createBroadcastChannelVoiceSignalingPort({ profileId: "lab" })).toBeNull();
    } finally {
      globalThis.BroadcastChannel = prev;
    }
  });
});
