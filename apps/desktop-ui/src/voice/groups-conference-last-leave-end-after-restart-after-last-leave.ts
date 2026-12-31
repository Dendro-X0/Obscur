/**
 * R5af — Groups conference last-leave-end after restart-after-last-leave prove.
 * sfuVideoClaimable always false · multipartySyncClaimable always false.
 */

import { type GroupMemberForConference } from "./conference-from-group";
import {
  createLabConferenceRoomPorts,
  type ConferenceRoomPorts,
  type ConferenceRoomStatus,
} from "./conference-room-ports";
import { proveGroupsConferenceLastLeaveEnd } from "./groups-conference-last-leave-end";
import { proveGroupsConferenceRestartAfterLastLeave } from "./groups-conference-restart-after-last-leave";

export type ProveGroupsConferenceLastLeaveEndAfterRestartAfterLastLeaveResult = Readonly<{
  ok: boolean;
  sfuVideoClaimable: false;
  multipartySyncClaimable: false;
  ended: boolean;
  room: ConferenceRoomStatus | null;
  detail: string;
}>;

/** Restart after last-leave then last-leave ends again · Pass flags false. */
export const proveGroupsConferenceLastLeaveEndAfterRestartAfterLastLeave = (params: Readonly<{
  ports: ConferenceRoomPorts;
  groupId: string;
  members: ReadonlyArray<GroupMemberForConference>;
  startIfNeeded?: boolean;
}>): ProveGroupsConferenceLastLeaveEndAfterRestartAfterLastLeaveResult => {
  if (params.members.length < 2) {
    return {
      ok: false,
      sfuVideoClaimable: false,
      multipartySyncClaimable: false,
      ended: false,
      room: params.ports.getStatus(),
      detail: "Need ≥2 members for last-leave end after restart after last leave · SFU video Pass not claimed · ≠ multiparty sync Pass",
    };
  }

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
      ended: false,
      room: restarted.room,
      detail: `${restarted.detail} · last-leave end after restart after last leave refused`,
    };
  }

  const drained = proveGroupsConferenceLastLeaveEnd({
    ports: params.ports,
    groupId: params.groupId,
    members: params.members,
  });
  const ok = drained.ok === true && drained.ended === true && drained.room?.phase === "ended";

  return {
    ok,
    sfuVideoClaimable: false,
    multipartySyncClaimable: false,
    ended: ok,
    room: drained.room,
    detail: ok
      ? "Conference last leave ended after restart after last leave · SFU video Pass not claimed · ≠ multiparty sync Pass"
      : `${drained.detail} · last-leave end after restart after last leave incomplete`,
  };
};

export type GroupsConferenceLastLeaveEndAfterRestartAfterLastLeaveSoakResult = Readonly<{
  ok: boolean;
  classification: "Landed" | "Blocked";
  sfuVideoClaimable: false;
  multipartySyncClaimable: false;
  ended: boolean;
  detail: string;
}>;

/** Lab soak: start (≥2) → last-leave end → restart → last-leave end again · Pass flags stay false. */
export const runGroupsConferenceLastLeaveEndAfterRestartAfterLastLeaveSoak = (): GroupsConferenceLastLeaveEndAfterRestartAfterLastLeaveSoakResult => {
  const ports = createLabConferenceRoomPorts();
  const members = [
    { memberPubkey: "aa".repeat(32) },
    { memberPubkey: "bb".repeat(32) },
  ];
  const proved = proveGroupsConferenceLastLeaveEndAfterRestartAfterLastLeave({
    ports,
    groupId: "r5af-group",
    members,
    startIfNeeded: true,
  });
  if (
    !proved.ok
    || proved.ended !== true
    || proved.room?.phase !== "ended"
    || proved.sfuVideoClaimable !== false
    || proved.multipartySyncClaimable !== false
  ) {
    return {
      ok: false,
      classification: "Blocked",
      sfuVideoClaimable: false,
      multipartySyncClaimable: false,
      ended: proved.ended,
      detail: proved.detail,
    };
  }
  return {
    ok: true,
    classification: "Landed",
    sfuVideoClaimable: false,
    multipartySyncClaimable: false,
    ended: true,
    detail: proved.detail,
  };
};
