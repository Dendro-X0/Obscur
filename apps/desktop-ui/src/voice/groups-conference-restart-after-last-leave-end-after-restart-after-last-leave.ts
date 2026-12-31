/**
 * R5ag — Groups conference restart after last-leave-end after restart-after-last-leave prove.
 * sfuVideoClaimable always false · multipartySyncClaimable always false.
 */

import { type GroupMemberForConference } from "./conference-from-group";
import {
  createLabConferenceRoomPorts,
  type ConferenceRoomPorts,
  type ConferenceRoomStatus,
} from "./conference-room-ports";
import { proveGroupsConferenceLastLeaveEndAfterRestartAfterLastLeave } from "./groups-conference-last-leave-end-after-restart-after-last-leave";
import { restartGroupsConferenceAfterEnd } from "./groups-conference-restart";

export type ProveGroupsConferenceRestartAfterLastLeaveEndAfterRestartAfterLastLeaveResult = Readonly<{
  ok: boolean;
  sfuVideoClaimable: false;
  multipartySyncClaimable: false;
  restarted: boolean;
  room: ConferenceRoomStatus | null;
  detail: string;
}>;

/** Last-leave-end after restart-after-last-leave then restart again · Pass flags false. */
export const proveGroupsConferenceRestartAfterLastLeaveEndAfterRestartAfterLastLeave = (params: Readonly<{
  ports: ConferenceRoomPorts;
  groupId: string;
  members: ReadonlyArray<GroupMemberForConference>;
  startIfNeeded?: boolean;
}>): ProveGroupsConferenceRestartAfterLastLeaveEndAfterRestartAfterLastLeaveResult => {
  if (params.members.length < 2) {
    return {
      ok: false,
      sfuVideoClaimable: false,
      multipartySyncClaimable: false,
      restarted: false,
      room: params.ports.getStatus(),
      detail: "Need ≥2 members for restart after last-leave end after restart after last leave · SFU video Pass not claimed · ≠ multiparty sync Pass",
    };
  }

  const drained = proveGroupsConferenceLastLeaveEndAfterRestartAfterLastLeave({
    ports: params.ports,
    groupId: params.groupId,
    members: params.members,
    startIfNeeded: params.startIfNeeded,
  });
  if (!drained.ok || drained.ended !== true || drained.room?.phase !== "ended") {
    return {
      ok: false,
      sfuVideoClaimable: false,
      multipartySyncClaimable: false,
      restarted: false,
      room: drained.room,
      detail: `${drained.detail} · restart after last-leave end after restart after last leave refused`,
    };
  }

  const restarted = restartGroupsConferenceAfterEnd({
    ports: params.ports,
    groupId: params.groupId,
    members: params.members,
  });
  const ok = restarted.ok === true
    && restarted.room?.phase === "open"
    && (restarted.room.memberPeerIds.length ?? 0) >= 2;

  return {
    ok,
    sfuVideoClaimable: false,
    multipartySyncClaimable: false,
    restarted: ok,
    room: restarted.room,
    detail: ok
      ? "Conference restarted after last-leave end after restart after last leave · SFU video Pass not claimed · ≠ multiparty sync Pass"
      : `${restarted.detail} · restart after last-leave end after restart after last leave incomplete`,
  };
};

export type GroupsConferenceRestartAfterLastLeaveEndAfterRestartAfterLastLeaveSoakResult = Readonly<{
  ok: boolean;
  classification: "Landed" | "Blocked";
  sfuVideoClaimable: false;
  multipartySyncClaimable: false;
  restarted: boolean;
  detail: string;
}>;

/** Lab soak: start (≥2) → last-leave → restart → last-leave → restart again · Pass flags stay false. */
export const runGroupsConferenceRestartAfterLastLeaveEndAfterRestartAfterLastLeaveSoak = (): GroupsConferenceRestartAfterLastLeaveEndAfterRestartAfterLastLeaveSoakResult => {
  const ports = createLabConferenceRoomPorts();
  const members = [
    { memberPubkey: "aa".repeat(32) },
    { memberPubkey: "bb".repeat(32) },
  ];
  const proved = proveGroupsConferenceRestartAfterLastLeaveEndAfterRestartAfterLastLeave({
    ports,
    groupId: "r5ag-group",
    members,
    startIfNeeded: true,
  });
  if (
    !proved.ok
    || proved.restarted !== true
    || proved.room?.phase !== "open"
    || proved.sfuVideoClaimable !== false
    || proved.multipartySyncClaimable !== false
  ) {
    return {
      ok: false,
      classification: "Blocked",
      sfuVideoClaimable: false,
      multipartySyncClaimable: false,
      restarted: proved.restarted,
      detail: proved.detail,
    };
  }
  return {
    ok: true,
    classification: "Landed",
    sfuVideoClaimable: false,
    multipartySyncClaimable: false,
    restarted: true,
    detail: proved.detail,
  };
};
