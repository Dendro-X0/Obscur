/**
 * R5n — bind open conference room members → SFU video attach slots.
 * videoSessionReady may become true · sfuVideoClaimable always false.
 */

import {
  createLabConferenceRoomPorts,
  type ConferenceRoomPorts,
  type ConferenceRoomStatus,
} from "./conference-room-ports";
import {
  createLabSfuPorts,
  type SfuPorts,
  type SfuStatus,
} from "./sfu-ports";

export type ConferenceSfuVideoAttachResult = Readonly<{
  ok: boolean;
  room: ConferenceRoomStatus | null;
  sfu: SfuStatus;
  sfuVideoClaimable: false;
  detail: string;
}>;

export type AttachConferencePeersToSfuVideoParams = Readonly<{
  conference: ConferenceRoomPorts;
  sfu?: SfuPorts;
  /** Non-empty → SFU healthy for lab attach. */
  operatorUrl?: string;
}>;

/**
 * Sync open conference members into SFU join + video attach.
 * Requires ≥2 seated members · does not invent SFU video Pass.
 */
export const attachConferencePeersToSfuVideo = (
  params: AttachConferencePeersToSfuVideoParams,
): ConferenceSfuVideoAttachResult => {
  const room = params.conference.getStatus();
  const sfu = params.sfu ?? createLabSfuPorts({
    operatorUrl: params.operatorUrl ?? "https://sfu.lab.local",
  });

  if (!room || room.phase !== "open") {
    return {
      ok: false,
      room,
      sfu: sfu.getStatus(),
      sfuVideoClaimable: false,
      detail: "Conference room not open · SFU video Pass not claimed",
    };
  }

  if (room.memberPeerIds.length < 2) {
    return {
      ok: false,
      room,
      sfu: sfu.getStatus(),
      sfuVideoClaimable: false,
      detail: "Need ≥2 conference members before SFU video attach · Pass not claimed",
    };
  }

  if (params.operatorUrl !== undefined) {
    sfu.setOperatorUrl(params.operatorUrl);
  } else if (!sfu.getStatus().operatorUrl) {
    sfu.setOperatorUrl("https://sfu.lab.local");
  }

  sfu.setAcceptedMembers(room.memberPeerIds);
  sfu.openRoom(room.roomId);

  for (const peerId of room.memberPeerIds) {
    const joined = sfu.join(peerId);
    if (!joined.ok && joined.reason !== "already_joined") {
      return {
        ok: false,
        room,
        sfu: sfu.getStatus(),
        sfuVideoClaimable: false,
        detail: `SFU join failed (${joined.reason}) · SFU video Pass not claimed`,
      };
    }
    const attached = sfu.setVideoAttached(peerId, true);
    if (!attached.ok) {
      return {
        ok: false,
        room,
        sfu: sfu.getStatus(),
        sfuVideoClaimable: false,
        detail: `SFU video attach failed (${attached.reason}) · Pass not claimed`,
      };
    }
  }

  const status = sfu.getStatus();
  if (!status.videoSessionReady) {
    return {
      ok: false,
      room,
      sfu: status,
      sfuVideoClaimable: false,
      detail: "Conference peers joined · videoSessionReady false · SFU video Pass not claimed",
    };
  }

  return {
    ok: true,
    room,
    sfu: status,
    sfuVideoClaimable: false,
    detail:
      `Conference→SFU video attach ready (${status.videoAttachedPeerIds.length} peers) · sfuVideoClaimable false · SFU video Pass not claimed`,
  };
};

export type ConferenceSfuVideoWireSoakResult = Readonly<{
  ok: boolean;
  classification: "Landed" | "Blocked";
  sfuVideoClaimable: false;
  videoSessionReady: boolean;
  detail: string;
}>;

/** Lab soak: create 2-peer conference → attach SFU video · Pass stays false. */
export const runConferenceSfuVideoWireSoak = (
  params?: Readonly<{
    conference?: ConferenceRoomPorts;
    sfu?: SfuPorts;
  }>,
): ConferenceSfuVideoWireSoakResult => {
  const conference = params?.conference ?? createLabConferenceRoomPorts();
  const alice = "aa".repeat(32);
  const bob = "bb".repeat(32);

  conference.createRoom({ roomId: "r5n-conf-sfu", hostPeerId: alice });
  conference.join({ peerId: bob });

  const attached = attachConferencePeersToSfuVideo({
    conference,
    sfu: params?.sfu,
    operatorUrl: "https://sfu.lab.local",
  });

  if (!attached.ok) {
    return {
      ok: false,
      classification: "Blocked",
      sfuVideoClaimable: false,
      videoSessionReady: attached.sfu.videoSessionReady,
      detail: attached.detail,
    };
  }

  return {
    ok: true,
    classification: "Landed",
    sfuVideoClaimable: false,
    videoSessionReady: attached.sfu.videoSessionReady,
    detail: attached.detail,
  };
};
