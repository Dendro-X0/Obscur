/**
 * R5g — 3-peer small-group audio mesh soak (pairwise 1:1 deliver hitch).
 * ≠ SFU video · ≠ E2EE conference.
 */

import {
  conferenceClaimableFromRoom,
  createLabConferenceRoomPorts,
  type ConferenceRoomStatus,
} from "./conference-room-ports";
import { createDeliverVoiceSignalingPort } from "./deliver-voice-signaling";
import {
  evaluateMediaPartialReadiness,
  remasterMediaPartialReadinessInput,
  type MediaPartialReadiness,
} from "./media-partial-readiness";
import type { RequestMediaStreamFn } from "./media-access";
import { createLinkedPeerConnectionPair } from "./stub-peer-connection";
import { createWebrtcVoicePorts } from "./webrtc-voice-ports";

export type ConferenceMeshSoakResult = Readonly<{
  ok: boolean;
  classification: "Pass" | "Blocked";
  conferenceClaimable: boolean;
  memberCount: number;
  pairwiseLegsOk: number;
  room: ConferenceRoomStatus | null;
  readiness: MediaPartialReadiness;
  detail: string;
}>;

const fakeTrack = (kind: "audio" | "video", id: string): MediaStreamTrack => ({
  kind,
  id,
  stop: () => undefined,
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

const hitchPair = async (
  hostId: string,
  joinerId: string,
): Promise<boolean> => {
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

  await host.startOutgoing({ peerId: joinerId, peerLabel: "peer" });
  await Promise.resolve();
  await Promise.resolve();
  await new Promise((r) => setTimeout(r, 0));

  const ok = host.getStatus()?.hasRemoteMedia === true
    && joiner.getStatus()?.hasRemoteMedia === true;
  await host.endCall();
  await joiner.endCall();
  return ok;
};

export const runConferenceThreePeerMeshSoak = async (): Promise<ConferenceMeshSoakResult> => {
  const a = `aa${"11".repeat(31)}`;
  const b = `bb${"22".repeat(31)}`;
  const c = `cc${"33".repeat(31)}`;

  const roomPorts = createLabConferenceRoomPorts();
  const room = roomPorts.createRoom({ roomId: "conf-r5g", hostPeerId: a });
  roomPorts.join({ peerId: b });
  roomPorts.join({ peerId: c });

  const legs = await Promise.all([
    hitchPair(a, b),
    hitchPair(a, c),
    hitchPair(b, c),
  ]);
  const pairwiseLegsOk = legs.filter(Boolean).length;
  const meshOk = pairwiseLegsOk === 3;
  if (meshOk) {
    roomPorts.setMediaMeshOk(true);
  }

  const status = roomPorts.getStatus();
  const conferenceClaimable = conferenceClaimableFromRoom(status);
  const readiness = evaluateMediaPartialReadiness(remasterMediaPartialReadinessInput({
    hasStrangerHitchCarrier: true,
    hasCameraUsable: true,
    hasCameraDevicePresent: true,
    hasConference: conferenceClaimable,
  }));

  void room;
  return {
    ok: conferenceClaimable,
    classification: conferenceClaimable ? "Pass" : "Blocked",
    conferenceClaimable,
    memberCount: status?.memberPeerIds.length ?? 0,
    pairwiseLegsOk,
    room: status,
    readiness,
    detail: conferenceClaimable
      ? "Conference Pass — 3-peer audio mesh · N≤4 room · SFU video / E2EE conference not claimed"
      : `Conference Blocked — legsOk=${pairwiseLegsOk}/3 · SFU video not claimed`,
  };
};
