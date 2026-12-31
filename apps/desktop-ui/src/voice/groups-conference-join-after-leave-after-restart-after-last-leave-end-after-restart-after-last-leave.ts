/**
 * R5ai — Groups conference join after leave-after-restart-after-last-leave-end-after-restart-after-last-leave prove.
 * sfuVideoClaimable always false · multipartySyncClaimable always false.
 */

import { type GroupMemberForConference } from "./conference-from-group";
import {
  createLabConferenceRoomPorts,
  type ConferenceRoomPorts,
  type ConferenceRoomStatus,
} from "./conference-room-ports";
import { joinGroupsConferenceMember } from "./groups-conference-join-member";
import { proveGroupsConferenceLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave } from "./groups-conference-leave-after-restart-after-last-leave-end-after-restart-after-last-leave";

export type ProveGroupsConferenceJoinAfterLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveResult = Readonly<{
  ok: boolean;
  sfuVideoClaimable: false;
  multipartySyncClaimable: false;
  joined: boolean;
  joinedPeerId: string | null;
  room: ConferenceRoomStatus | null;
  detail: string;
}>;

/** Leave after double-restart path then rejoin that peer · Pass flags false. */
export const proveGroupsConferenceJoinAfterLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave = (params: Readonly<{
  ports: ConferenceRoomPorts;
  groupId: string;
  members: ReadonlyArray<GroupMemberForConference>;
  startIfNeeded?: boolean;
}>): ProveGroupsConferenceJoinAfterLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveResult => {
  const left = proveGroupsConferenceLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave({
    ports: params.ports,
    groupId: params.groupId,
    members: params.members,
    startIfNeeded: params.startIfNeeded,
  });
  if (!left.ok || left.left !== true || !left.leftPeerId || left.room?.phase !== "open") {
    return {
      ok: false,
      sfuVideoClaimable: false,
      multipartySyncClaimable: false,
      joined: false,
      joinedPeerId: null,
      room: left.room,
      detail: `${left.detail} · join after leave after restart after last-leave end after restart after last leave refused`,
    };
  }

  const joined = joinGroupsConferenceMember({
    ports: params.ports,
    peerId: left.leftPeerId,
  });
  const ok = joined.ok === true
    && joined.joinedPeerId === left.leftPeerId
    && joined.room?.phase === "open"
    && joined.room.memberPeerIds.includes(left.leftPeerId);

  return {
    ok,
    sfuVideoClaimable: false,
    multipartySyncClaimable: false,
    joined: ok,
    joinedPeerId: ok ? left.leftPeerId : null,
    room: joined.room,
    detail: ok
      ? `Conference member joined after leave after restart after last-leave end after restart after last leave · ${left.leftPeerId.slice(0, 8)}… · SFU video Pass not claimed · ≠ multiparty sync Pass`
      : `${joined.detail} · join after leave after restart after last-leave end after restart after last leave incomplete`,
  };
};

export type GroupsConferenceJoinAfterLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveSoakResult = Readonly<{
  ok: boolean;
  classification: "Landed" | "Blocked";
  sfuVideoClaimable: false;
  multipartySyncClaimable: false;
  joined: boolean;
  detail: string;
}>;

/** Lab soak: start (≥3) → last-leave → restart → last-leave → restart → leave → join same · Pass flags stay false. */
export const runGroupsConferenceJoinAfterLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveSoak = (): GroupsConferenceJoinAfterLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveSoakResult => {
  const ports = createLabConferenceRoomPorts();
  const members = [
    { memberPubkey: "aa".repeat(32) },
    { memberPubkey: "bb".repeat(32) },
    { memberPubkey: "cc".repeat(32) },
  ];
  const proved = proveGroupsConferenceJoinAfterLeaveAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave({
    ports,
    groupId: "r5ai-group",
    members,
    startIfNeeded: true,
  });
  if (
    !proved.ok
    || proved.joined !== true
    || proved.room?.phase !== "open"
    || proved.sfuVideoClaimable !== false
    || proved.multipartySyncClaimable !== false
  ) {
    return {
      ok: false,
      classification: "Blocked",
      sfuVideoClaimable: false,
      multipartySyncClaimable: false,
      joined: proved.joined,
      detail: proved.detail,
    };
  }
  return {
    ok: true,
    classification: "Landed",
    sfuVideoClaimable: false,
    multipartySyncClaimable: false,
    joined: true,
    detail: proved.detail,
  };
};
