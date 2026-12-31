/**
 * R5t — Groups conference leave-member prove.
 * sfuVideoClaimable always false · multipartySyncClaimable always false.
 */

import { startConferenceFromGroupMembers } from "./conference-from-group";
import {
  createLabConferenceRoomPorts,
  type ConferenceRoomPorts,
  type ConferenceRoomStatus,
} from "./conference-room-ports";

export type LeaveGroupsConferenceMemberResult = Readonly<{
  ok: boolean;
  sfuVideoClaimable: false;
  multipartySyncClaimable: false;
  room: ConferenceRoomStatus | null;
  leftPeerId: string | null;
  detail: string;
}>;

const normalizePeer = (value: string): string => value.trim().toLowerCase();

/** Leave one seated peer from an open conference · Pass flags false. */
export const leaveGroupsConferenceMember = (params: Readonly<{
  ports: ConferenceRoomPorts;
  peerId: string;
}>): LeaveGroupsConferenceMemberResult => {
  const peer = normalizePeer(params.peerId);
  const before = params.ports.getStatus();
  if (!before || before.phase !== "open") {
    return {
      ok: false,
      sfuVideoClaimable: false,
      multipartySyncClaimable: false,
      room: before,
      leftPeerId: null,
      detail: "No open conference to leave · SFU video Pass not claimed · ≠ multiparty sync Pass",
    };
  }
  if (!peer) {
    return {
      ok: false,
      sfuVideoClaimable: false,
      multipartySyncClaimable: false,
      room: before,
      leftPeerId: null,
      detail: "Peer id required · SFU video Pass not claimed · ≠ multiparty sync Pass",
    };
  }
  if (!before.memberPeerIds.includes(peer)) {
    return {
      ok: false,
      sfuVideoClaimable: false,
      multipartySyncClaimable: false,
      room: before,
      leftPeerId: null,
      detail: "Peer not seated · SFU video Pass not claimed · ≠ multiparty sync Pass",
    };
  }

  const room = params.ports.leave({ peerId: peer });
  const ok = room !== null && !room.memberPeerIds.includes(peer);

  return {
    ok,
    sfuVideoClaimable: false,
    multipartySyncClaimable: false,
    room,
    leftPeerId: ok ? peer : null,
    detail: ok
      ? `Conference member left · ${peer.slice(0, 8)}… · SFU video Pass not claimed · ≠ multiparty sync Pass`
      : "Conference leave incomplete · SFU video Pass not claimed · ≠ multiparty sync Pass",
  };
};

/** Prefer last non-host seated peer when ≥2; else last seated. */
export const pickConferenceLeavePeerId = (
  room: ConferenceRoomStatus | null | undefined,
): string | null => {
  if (!room || room.phase !== "open" || room.memberPeerIds.length < 2) {
    return null;
  }
  return room.memberPeerIds[room.memberPeerIds.length - 1] ?? null;
};

export type GroupsConferenceLeaveMemberSoakResult = Readonly<{
  ok: boolean;
  classification: "Landed" | "Blocked";
  sfuVideoClaimable: false;
  multipartySyncClaimable: false;
  detail: string;
}>;

/** Lab soak: start (≥3) → leave one → prove open without that peer · Pass flags stay false. */
export const runGroupsConferenceLeaveMemberSoak = (): GroupsConferenceLeaveMemberSoakResult => {
  const ports = createLabConferenceRoomPorts();
  const members = [
    { memberPubkey: "aa".repeat(32) },
    { memberPubkey: "bb".repeat(32) },
    { memberPubkey: "cc".repeat(32) },
  ];
  const started = startConferenceFromGroupMembers({
    ports,
    groupId: "r5t-group",
    members,
  });
  if (!started.ok || started.room?.phase !== "open" || (started.room.memberPeerIds.length ?? 0) < 3) {
    return {
      ok: false,
      classification: "Blocked",
      sfuVideoClaimable: false,
      multipartySyncClaimable: false,
      detail: started.detail,
    };
  }

  const leavePeer = pickConferenceLeavePeerId(started.room);
  if (!leavePeer) {
    return {
      ok: false,
      classification: "Blocked",
      sfuVideoClaimable: false,
      multipartySyncClaimable: false,
      detail: "No leave peer · SFU video Pass not claimed · ≠ multiparty sync Pass",
    };
  }

  const left = leaveGroupsConferenceMember({ ports, peerId: leavePeer });
  if (
    !left.ok
    || left.room?.phase !== "open"
    || left.room.memberPeerIds.includes(leavePeer)
    || left.sfuVideoClaimable !== false
    || left.multipartySyncClaimable !== false
  ) {
    return {
      ok: false,
      classification: "Blocked",
      sfuVideoClaimable: false,
      multipartySyncClaimable: false,
      detail: left.detail,
    };
  }

  return {
    ok: true,
    classification: "Landed",
    sfuVideoClaimable: false,
    multipartySyncClaimable: false,
    detail: left.detail,
  };
};
