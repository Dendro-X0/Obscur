import { afterEach, describe, expect, it, vi } from "vitest";
import { shouldShowPeerHitchBanner } from "./ports";
import { createWebrtcVoicePorts } from "./webrtc-voice-ports";
import type { MediaStreamRequestResult, RequestMediaStreamFn } from "./media-access";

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
    getTracks: () => tracks,
    getAudioTracks: () => audio,
    getVideoTracks: () => video,
    addTrack: vi.fn(),
  } as unknown as MediaStream;
};

const mergeFake = (audio: MediaStream, video: MediaStream): MediaStream => (
  fakeStream([...audio.getAudioTracks(), ...video.getVideoTracks()])
);

const stubPc = () => ({
  addTrack: vi.fn(),
  close: vi.fn(),
  ontrack: null,
} as unknown as RTCPeerConnection);

describe("webrtc VoicePorts (R3b)", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("acquires mic and connects as local-preview webrtc", async () => {
    vi.useFakeTimers();
    const requestStream: RequestMediaStreamFn = async ({ kind }) => {
      if (kind === "microphone") {
        return { ok: true, stream: fakeStream([fakeTrack("audio", "a")]) };
      }
      return { ok: false, reasonCode: "not_found", errorName: "NotFoundError" };
    };
    const ports = createWebrtcVoicePorts({
      requestStream,
      mergeAvStreams: mergeFake,
      createEmptyStream: () => fakeStream([]),
      connectSettleMs: 20,
      createPeerConnection: stubPc,
    });

    const started = await ports.startOutgoing({
      peerId: "aa".repeat(32),
      peerLabel: "Alice",
    });
    expect(started.transport).toBe("webrtc");
    expect(started.phase).toBe("connecting");
    expect(started.hasLocalMedia).toBe(true);
    expect(started.hasRemoteMedia).toBe(false);
    expect(started.mediaMode).toBe("audio");
    expect(ports.getLocalStream()).not.toBeNull();
    expect(shouldShowPeerHitchBanner(started)).toBe(true);

    await vi.advanceTimersByTimeAsync(20);
    const connected = ports.getStatus();
    expect(connected?.phase).toBe("connected");
    expect(shouldShowPeerHitchBanner(connected)).toBe(true);

    await ports.endCall();
    expect(ports.getStatus()?.phase).toBe("ended");
  });

  it("video with camera → mediaMode video", async () => {
    const requestStream: RequestMediaStreamFn = async ({ kind }) => {
      if (kind === "microphone") {
        return { ok: true, stream: fakeStream([fakeTrack("audio", "a")]) };
      }
      return { ok: true, stream: fakeStream([fakeTrack("video", "v")]) };
    };
    const ports = createWebrtcVoicePorts({
      requestStream,
      mergeAvStreams: mergeFake,
      createEmptyStream: () => fakeStream([]),
      connectSettleMs: 0,
      createPeerConnection: stubPc,
    });
    const started = await ports.startOutgoing({
      peerId: "bb".repeat(32),
      peerLabel: "Bob",
      callType: "video",
    });
    expect(started.mediaMode).toBe("video");
    expect(started.hasLocalMedia).toBe(true);
  });

  it("video without camera → voice_fallback", async () => {
    const requestStream: RequestMediaStreamFn = async ({ kind }) => {
      if (kind === "microphone") {
        return { ok: true, stream: fakeStream([fakeTrack("audio", "a")]) };
      }
      return { ok: false, reasonCode: "permission_denied", errorName: "NotAllowedError" };
    };
    const ports = createWebrtcVoicePorts({
      requestStream,
      mergeAvStreams: mergeFake,
      createEmptyStream: () => fakeStream([]),
      connectSettleMs: 0,
      createPeerConnection: stubPc,
    });
    const started = await ports.startOutgoing({
      peerId: "cc".repeat(32),
      peerLabel: "Cam",
      callType: "video",
    });
    expect(started.mediaMode).toBe("voice_fallback");
  });

  it("mic failure ends and throws", async () => {
    const requestStream = async (): Promise<MediaStreamRequestResult> => ({
      ok: false,
      reasonCode: "permission_denied",
      errorName: "NotAllowedError",
    });
    const ports = createWebrtcVoicePorts({
      requestStream,
      mergeAvStreams: mergeFake,
      createEmptyStream: () => fakeStream([]),
      createPeerConnection: stubPc,
    });
    await expect(ports.startOutgoing({
      peerId: "dd".repeat(32),
      peerLabel: "Deny",
    })).rejects.toThrow(/Microphone/);
  });
});
