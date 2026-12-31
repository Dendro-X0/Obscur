import { describe, expect, it, vi } from "vitest";
import { shouldShowPeerHitchBanner } from "./ports";
import { createLabSignalingBus } from "./signaling";
import { createLinkedPeerConnectionPair } from "./stub-peer-connection";
import { createWebrtcVoicePorts } from "./webrtc-voice-ports";
import type { RequestMediaStreamFn } from "./media-access";

const fakeTrack = (kind: "audio" | "video", id: string): MediaStreamTrack => ({
  kind,
  id,
  stop: vi.fn(),
  addEventListener: vi.fn(),
  removeEventListener: vi.fn(),
} as unknown as MediaStreamTrack);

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

const mergeFake = (audio: MediaStream, video: MediaStream): MediaStream => (
  fakeStream([...audio.getAudioTracks(), ...video.getVideoTracks()])
);

describe("R5b peer hitch loopback", () => {
  it("host+joiner exchange → hasRemoteMedia on both", async () => {
    const bus = createLabSignalingBus();
    const pcs = createLinkedPeerConnectionPair();
    const hostId = "aa".repeat(32);
    const joinerId = "bb".repeat(32);

    const requestStream: RequestMediaStreamFn = async ({ kind }) => {
      if (kind === "microphone") {
        return { ok: true, stream: fakeStream([fakeTrack("audio", `a-${Math.random()}`)]) };
      }
      return { ok: false, reasonCode: "not_found", errorName: "NotFoundError" };
    };

    const host = createWebrtcVoicePorts({
      requestStream,
      mergeAvStreams: mergeFake,
      createEmptyStream: () => fakeStream([]),
      createPeerConnection: pcs.host,
      signaling: bus,
      selfPeerId: hostId,
    });

    const joiner = createWebrtcVoicePorts({
      requestStream,
      mergeAvStreams: mergeFake,
      createEmptyStream: () => fakeStream([]),
      createPeerConnection: pcs.joiner,
      signaling: bus,
      selfPeerId: joinerId,
      autoAnswerOffers: true,
    });

    await host.startOutgoing({
      peerId: joinerId,
      peerLabel: "Joiner",
    });

    // Allow auto-answer microtask chain
    await Promise.resolve();
    await Promise.resolve();
    await new Promise((r) => setTimeout(r, 0));

    const hostStatus = host.getStatus();
    const joinerStatus = joiner.getStatus();
    expect(hostStatus?.phase).toBe("connected");
    expect(joinerStatus?.phase).toBe("connected");
    expect(hostStatus?.hasRemoteMedia).toBe(true);
    expect(joinerStatus?.hasRemoteMedia).toBe(true);
    expect(shouldShowPeerHitchBanner(hostStatus)).toBe(false);
    expect(host.getRemoteStream()).not.toBeNull();
    expect(joiner.getRemoteStream()).not.toBeNull();

    await host.endCall();
    await joiner.endCall();
  });
});
