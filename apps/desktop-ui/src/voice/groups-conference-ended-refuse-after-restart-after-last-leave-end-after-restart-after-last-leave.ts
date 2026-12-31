/**
 * R5al — Groups conference ended-refuse after restart-after-last-leave-end-after-restart-after-last-leave prove.
 * sfuVideoClaimable always false · multipartySyncClaimable always false.
 */

import { type GroupMemberForConference } from "./conference-from-group";
import {
  createLabConferenceRoomPorts,
  type ConferenceRoomPorts,
  type ConferenceRoomStatus,
} from "./conference-room-ports";
import { proveGroupsConferenceEndedRefuse } from "./groups-conference-ended-refuse";
import { proveGroupsConferenceRestartAfterLastLeaveEndAfterRestartAfterLastLeave } from "./groups-conference-restart-after-last-leave-end-after-restart-after-last-leave";

export type ProveGroupsConferenceEndedRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveResult = Readonly<{
  ok: boolean;
  sfuVideoClaimable: false;
  multipartySyncClaimable: false;
  refused: boolean;
  room: ConferenceRoomStatus | null;
  detail: string;
}>;

/** Double-restart path then ended-room refuse · Pass flags false. */
export const proveGroupsConferenceEndedRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave = (params: Readonly<{
  ports: ConferenceRoomPorts;
  groupId: string;
  members: ReadonlyArray<GroupMemberForConference>;
  startIfNeeded?: boolean;
}>): ProveGroupsConferenceEndedRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveResult => {
  if (params.members.length < 2) {
    return {
      ok: false,
      sfuVideoClaimable: false,
      multipartySyncClaimable: false,
      refused: false,
      room: params.ports.getStatus(),
      detail: "Need ≥2 members for ended refuse after restart after last-leave end after restart after last leave · SFU video Pass not claimed · ≠ multiparty sync Pass",
    };
  }

  const restarted = proveGroupsConferenceRestartAfterLastLeaveEndAfterRestartAfterLastLeave({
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
      refused: false,
      room: restarted.room,
      detail: `${restarted.detail} · ended refuse after restart after last-leave end after restart after last leave refused`,
    };
  }

  const ended = proveGroupsConferenceEndedRefuse({
    ports: params.ports,
    groupId: params.groupId,
    members: params.members,
  });
  const ok = ended.ok === true && ended.refused === true && ended.room?.phase === "ended";

  return {
    ok,
    sfuVideoClaimable: false,
    multipartySyncClaimable: false,
    refused: ok,
    room: ended.room,
    detail: ok
      ? "Conference ended refuse after restart after last-leave end after restart after last leave · SFU video Pass not claimed · ≠ multiparty sync Pass"
      : `${ended.detail} · ended refuse after restart after last-leave end after restart after last leave incomplete`,
  };
};

export type GroupsConferenceEndedRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveSoakResult = Readonly<{
  ok: boolean;
  classification: "Landed" | "Blocked";
  sfuVideoClaimable: false;
  multipartySyncClaimable: false;
  refused: boolean;
  detail: string;
}>;

/** Lab soak: start (≥2) → last-leave → restart → last-leave → restart → end → refuse join · Pass flags stay false. */
export const runGroupsConferenceEndedRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveSoak = (): GroupsConferenceEndedRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveSoakResult => {
  const ports = createLabConferenceRoomPorts();
  const members = [
    { memberPubkey: "aa".repeat(32) },
    { memberPubkey: "bb".repeat(32) },
  ];
  const proved = proveGroupsConferenceEndedRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave({
    ports,
    groupId: "r5al-group",
    members,
    startIfNeeded: true,
  });
  if (
    !proved.ok
    || proved.refused !== true
    || proved.room?.phase !== "ended"
    || proved.sfuVideoClaimable !== false
    || proved.multipartySyncClaimable !== false
  ) {
    return {
      ok: false,
      classification: "Blocked",
      sfuVideoClaimable: false,
      multipartySyncClaimable: false,
      refused: proved.refused,
      detail: proved.detail,
    };
  }
  return {
    ok: true,
    classification: "Landed",
    sfuVideoClaimable: false,
    multipartySyncClaimable: false,
    refused: true,
    detail: proved.detail,
  };
};
