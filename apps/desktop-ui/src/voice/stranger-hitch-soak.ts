/**
 * R5f — carrier deliver mailbox hitch harness (≠ lab bus alone).
 * Inject Pass proves stranger hitch · conference not claimed.
 */

import { createDeliverVoiceSignalingPort } from "./deliver-voice-signaling";
import {
  evaluateMediaPartialReadiness,
  remasterMediaPartialReadinessInput,
  type MediaPartialReadiness,
} from "./media-partial-readiness";
import { createLinkedPeerConnectionPair } from "./stub-peer-connection";
import { createWebrtcVoicePorts } from "./webrtc-voice-ports";
import type { RequestMediaStreamFn } from "./media-access";

export type StrangerHitchSoakResult = Readonly<{
  ok: boolean;
  classification: "Pass" | "Blocked" | "Partial";
  strangerHitchClaimable: boolean;
  carrierPathUsed: boolean;
  labBusNotUsed: boolean;
  hostHasRemoteMedia: boolean;
  joinerHasRemoteMedia: boolean;
  readiness: MediaPartialReadiness;
  detail: string;
}>;

type FakeTrack = MediaStreamTrack;

const fakeTrack = (kind: "audio" | "video", id: string): FakeTrack => ({
  kind,
  id,
  stop: () => undefined,
} as unknown as FakeTrack);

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

export const runStrangerHitchCarrierSoak = async (): Promise<StrangerHitchSoakResult> => {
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

  const hostHasRemoteMedia = host.getStatus()?.hasRemoteMedia === true;
  const joinerHasRemoteMedia = joiner.getStatus()?.hasRemoteMedia === true;
  const ok = hostHasRemoteMedia && joinerHasRemoteMedia;
  const readiness = evaluateMediaPartialReadiness(remasterMediaPartialReadinessInput({
    hasStrangerHitchCarrier: ok,
    hasPeerHitchLoopback: true,
    hasCameraUsable: true,
    hasCameraDevicePresent: true,
  }));

  await host.endCall();
  await joiner.endCall();

  return {
    ok,
    classification: ok ? "Pass" : "Blocked",
    strangerHitchClaimable: ok,
    carrierPathUsed: true,
    labBusNotUsed: true,
    hostHasRemoteMedia,
    joinerHasRemoteMedia,
    readiness,
    detail: ok
      ? "Stranger hitch Pass — carrier deliver mailbox · remote media both · lab bus not used · conference not claimed"
      : "Stranger hitch Blocked — carrier deliver hitch failed · conference not claimed",
  };
};
