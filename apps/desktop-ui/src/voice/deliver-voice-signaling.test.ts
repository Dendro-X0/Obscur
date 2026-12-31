import { describe, expect, it, vi } from "vitest";
import { createDeliverVoiceSignalingPort } from "./deliver-voice-signaling";
import { createLabSignalingBus } from "./signaling";
import { createLinkedPeerConnectionPair } from "./stub-peer-connection";
import { createWebrtcVoicePorts } from "./webrtc-voice-ports";
import type { RequestMediaStreamFn } from "./media-access";

const fakeTrack = (kind: "audio" | "video", id: string): MediaStreamTrack => ({
  kind,
  id,
  stop: vi.fn(),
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

describe("deliver voice signaling (R5c)", () => {
  it("publish → peer ingest fans out decoded signal", async () => {
    const inbox = new Map<string, string[]>();
    const hostSignal = createDeliverVoiceSignalingPort({
      deliver: async ({ peerId, plaintext }) => {
        const list = inbox.get(peerId) ?? [];
        list.push(plaintext);
        inbox.set(peerId, list);
      },
    });
    const joinerSignal = createDeliverVoiceSignalingPort({
      deliver: async ({ peerId, plaintext }) => {
        const list = inbox.get(peerId) ?? [];
        list.push(plaintext);
        inbox.set(peerId, list);
      },
    });

    const seen: string[] = [];
    joinerSignal.subscribe((message) => {
      seen.push(message.kind);
    });

    hostSignal.publish({
      kind: "offer",
      callId: "c1",
      fromPeerId: "aa".repeat(32),
      toPeerId: "bb".repeat(32),
      sdp: "offer-sdp",
      callType: "voice",
    });

    await Promise.resolve();
    const delivered = inbox.get("bb".repeat(32)) ?? [];
    expect(delivered).toHaveLength(1);
    const ingested = joinerSignal.ingestPlaintext(delivered[0]!);
    expect(ingested?.kind).toBe("offer");
    expect(seen).toEqual(["offer"]);
  });

  it("deliver bridge can hitch webrtc pair (mailbox)", async () => {
    const hostId = "aa".repeat(32);
    const joinerId = "bb".repeat(32);
    const mailboxes = new Map<string, Array<(plaintext: string) => void>>();

    const hostSignal = createDeliverVoiceSignalingPort({
      deliver: async ({ peerId, plaintext }) => {
        for (const listener of mailboxes.get(peerId) ?? []) {
          listener(plaintext);
        }
      },
    });
    const joinerSignal = createDeliverVoiceSignalingPort({
      deliver: async ({ peerId, plaintext }) => {
        for (const listener of mailboxes.get(peerId) ?? []) {
          listener(plaintext);
        }
      },
    });

    mailboxes.set(hostId, [(plaintext) => {
      hostSignal.ingestPlaintext(plaintext);
    }]);
    mailboxes.set(joinerId, [(plaintext) => {
      joinerSignal.ingestPlaintext(plaintext);
    }]);

    const pcs = createLinkedPeerConnectionPair();
    const requestStream: RequestMediaStreamFn = async ({ kind }) => {
      if (kind === "microphone") {
        return { ok: true, stream: fakeStream([fakeTrack("audio", `a-${Math.random()}`)]) };
      }
      return { ok: false, reasonCode: "not_found", errorName: null };
    };
    const mergeAvStreams = (a: MediaStream, v: MediaStream) => (
      fakeStream([...a.getAudioTracks(), ...v.getVideoTracks()])
    );

    // Use deliver adapters as VoiceSignalingPort (same interface as lab bus).
    const host = createWebrtcVoicePorts({
      requestStream,
      mergeAvStreams,
      createEmptyStream: () => fakeStream([]),
      createPeerConnection: pcs.host,
      signaling: hostSignal,
      selfPeerId: hostId,
    });
    const joiner = createWebrtcVoicePorts({
      requestStream,
      mergeAvStreams,
      createEmptyStream: () => fakeStream([]),
      createPeerConnection: pcs.joiner,
      signaling: joinerSignal,
      selfPeerId: joinerId,
      autoAnswerOffers: true,
    });

    await host.startOutgoing({ peerId: joinerId, peerLabel: "Joiner" });
    await Promise.resolve();
    await Promise.resolve();
    await new Promise((r) => setTimeout(r, 0));

    expect(host.getStatus()?.hasRemoteMedia).toBe(true);
    expect(joiner.getStatus()?.hasRemoteMedia).toBe(true);

    // Lab bus still available as alternate (sanity).
    expect(createLabSignalingBus).toBeTypeOf("function");

    await host.endCall();
    await joiner.endCall();
  });
});
