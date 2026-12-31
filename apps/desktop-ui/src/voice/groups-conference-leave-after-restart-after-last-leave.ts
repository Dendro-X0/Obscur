/**
 * R5aa — Groups conference leave after restart-after-last-leave prove.
 * sfuVideoClaimable always false · multipartySyncClaimable always false.
 */

import { type GroupMemberForConference } from "./conference-from-group";
import {
  createLabConferenceRoomPorts,
  type ConferenceRoomPorts,
  type ConferenceRoomStatus,
} from "./conference-room-ports";
import {
  leaveGroupsConferenceMember,
  pickConferenceLeavePeerId,
} from "./groups-conference-leave-member";
import { proveGroupsConferenceRestartAfterLastLeave } from "./groups-conference-restart-after-last-leave";

export type ProveGroupsConferenceLeaveAfterRestartAfterLastLeaveResult = Readonly<{
  ok: boolean;
  sfuVideoClaimable: false;
  multipartySyncClaimable: false;
  left: boolean;
  leftPeerId: string | null;
  room: ConferenceRoomStatus | null;
  detail: string;
}>;

/** Restart after last-leave then leave one seated peer · Pass flags false. */
export const proveGroupsConferenceLeaveAfterRestartAfterLastLeave = (params: Readonly<{
  ports: ConferenceRoomPorts;
  groupId: string;
  members: ReadonlyArray<GroupMemberForConference>;
  startIfNeeded?: boolean;
}>): ProveGroupsConferenceLeaveAfterRestartAfterLastLeaveResult => {
  const restarted = proveGroupsConferenceRestartAfterLastLeave({
    ports: params.ports,
    groupId: params.groupId,
    members: params.members,
    startIfNeeded: params.startIfNeeded,
  });
  if (!restarted.ok || restarted.restarted !== true || restarted.room?.phase !== "open") {
    return {
      ok: false,
      sfuVideoClaimable: false,
      multipartySyncClaimable: false,
      left: false,
      leftPeerId: null,
      room: restarted.room,
      detail: `${restarted.detail} · leave after restart after last leave refused`,
    };
  }

  const peerId = pickConferenceLeavePeerId(restarted.room);
  if (!peerId) {
    return {
      ok: false,
      sfuVideoClaimable: false,
      multipartySyncClaimable: false,
      left: false,
      leftPeerId: null,
      room: restarted.room,
      detail: "Need ≥2 seated peers to leave one · SFU video Pass not claimed · ≠ multiparty sync Pass",
    };
  }

  const left = leaveGroupsConferenceMember({
    ports: params.ports,
    peerId,
  });
  const ok = left.ok === true
    && left.leftPeerId === peerId
    && left.room?.phase === "open"
    && !(left.room.memberPeerIds.includes(peerId));

  return {
    ok,
    sfuVideoClaimable: false,
    multipartySyncClaimable: false,
    left: ok,
    leftPeerId: ok ? peerId : null,
    room: left.room,
    detail: ok
      ? `Conference member left after restart after last leave · ${peerId.slice(0, 8)}… · SFU video Pass not claimed · ≠ multiparty sync Pass`
      : `${left.detail} · leave after restart after last leave incomplete`,
  };
};

export type GroupsConferenceLeaveAfterRestartAfterLastLeaveSoakResult = Readonly<{
  ok: boolean;
  classification: "Landed" | "Blocked";
  sfuVideoClaimable: false;
  multipartySyncClaimable: false;
  left: boolean;
  detail: string;
}>;

/** Lab soak: start (≥3) → last-leave end → restart → leave one · Pass flags stay false. */
export const runGroupsConferenceLeaveAfterRestartAfterLastLeaveSoak = (): GroupsConferenceLeaveAfterRestartAfterLastLeaveSoakResult => {
  const ports = createLabConferenceRoomPorts();
  const members = [
    { memberPubkey: "aa".repeat(32) },
    { memberPubkey: "bb".repeat(32) },
    { memberPubkey: "cc".repeat(32) },
  ];
  const proved = proveGroupsConferenceLeaveAfterRestartAfterLastLeave({
    ports,
    groupId: "r5aa-group",
    members,
    startIfNeeded: true,
  });
  if (
    !proved.ok
    || proved.left !== true
    || proved.room?.phase !== "open"
    || proved.sfuVideoClaimable !== false
    || proved.multipartySyncClaimable !== false
  ) {
    return {
      ok: false,
      classification: "Blocked",
      sfuVideoClaimable: false,
      multipartySyncClaimable: false,
      left: proved.left,
      detail: proved.detail,
    };
  }
  return {
    ok: true,
    classification: "Landed",
    sfuVideoClaimable: false,
    multipartySyncClaimable: false,
    left: true,
    detail: proved.detail,
  };
};
