/**
 * R5v — Groups conference leave→rejoin prove.
 * sfuVideoClaimable always false · multipartySyncClaimable always false.
 */

import { startConferenceFromGroupMembers } from "./conference-from-group";
import {
  createLabConferenceRoomPorts,
  type ConferenceRoomPorts,
  type ConferenceRoomStatus,
} from "./conference-room-ports";
import { joinGroupsConferenceMember } from "./groups-conference-join-member";
import {
  leaveGroupsConferenceMember,
  pickConferenceLeavePeerId,
} from "./groups-conference-leave-member";

export type LeaveRejoinGroupsConferenceMemberResult = Readonly<{
  ok: boolean;
  sfuVideoClaimable: false;
  multipartySyncClaimable: false;
  room: ConferenceRoomStatus | null;
  peerId: string | null;
  detail: string;
}>;

/** Leave one seated peer then rejoin the same peer · Pass flags false. */
export const leaveRejoinGroupsConferenceMember = (params: Readonly<{
  ports: ConferenceRoomPorts;
  peerId: string;
}>): LeaveRejoinGroupsConferenceMemberResult => {
  const left = leaveGroupsConferenceMember({
    ports: params.ports,
    peerId: params.peerId,
  });
  if (!left.ok || !left.leftPeerId) {
    return {
      ok: false,
      sfuVideoClaimable: false,
      multipartySyncClaimable: false,
      room: left.room,
      peerId: null,
      detail: `${left.detail} · leave→rejoin refused`,
    };
  }

  const rejoined = joinGroupsConferenceMember({
    ports: params.ports,
    peerId: left.leftPeerId,
  });
  if (
    !rejoined.ok
    || rejoined.room?.phase !== "open"
    || !rejoined.room.memberPeerIds.includes(left.leftPeerId)
  ) {
    return {
      ok: false,
      sfuVideoClaimable: false,
      multipartySyncClaimable: false,
      room: rejoined.room,
      peerId: left.leftPeerId,
      detail: `${rejoined.detail} · rejoin incomplete · SFU video Pass not claimed · ≠ multiparty sync Pass`,
    };
  }

  return {
    ok: true,
    sfuVideoClaimable: false,
    multipartySyncClaimable: false,
    room: rejoined.room,
    peerId: left.leftPeerId,
    detail: `Conference member leave→rejoin · ${left.leftPeerId.slice(0, 8)}… · SFU video Pass not claimed · ≠ multiparty sync Pass`,
  };
};

export type GroupsConferenceLeaveRejoinSoakResult = Readonly<{
  ok: boolean;
  classification: "Landed" | "Blocked";
  sfuVideoClaimable: false;
  multipartySyncClaimable: false;
  detail: string;
}>;

/** Lab soak: start (≥3) → leave one → rejoin same · Pass flags stay false. */
export const runGroupsConferenceLeaveRejoinSoak = (): GroupsConferenceLeaveRejoinSoakResult => {
  const ports = createLabConferenceRoomPorts();
  const members = [
    { memberPubkey: "aa".repeat(32) },
    { memberPubkey: "bb".repeat(32) },
    { memberPubkey: "cc".repeat(32) },
  ];
  const started = startConferenceFromGroupMembers({
    ports,
    groupId: "r5v-group",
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

  const peerId = pickConferenceLeavePeerId(started.room);
  if (!peerId) {
    return {
      ok: false,
      classification: "Blocked",
      sfuVideoClaimable: false,
      multipartySyncClaimable: false,
      detail: "No leave→rejoin peer · SFU video Pass not claimed · ≠ multiparty sync Pass",
    };
  }

  const cycled = leaveRejoinGroupsConferenceMember({ ports, peerId });
  if (
    !cycled.ok
    || cycled.room?.phase !== "open"
    || !cycled.room.memberPeerIds.includes(peerId)
    || cycled.room.memberPeerIds.length !== 3
    || cycled.sfuVideoClaimable !== false
    || cycled.multipartySyncClaimable !== false
  ) {
    return {
      ok: false,
      classification: "Blocked",
      sfuVideoClaimable: false,
      multipartySyncClaimable: false,
      detail: cycled.detail,
    };
  }

  return {
    ok: true,
    classification: "Landed",
    sfuVideoClaimable: false,
    multipartySyncClaimable: false,
    detail: cycled.detail,
  };
};
