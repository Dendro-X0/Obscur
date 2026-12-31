/**
 * R5ae — Groups conference ended-refuse after restart-after-last-leave prove.
 * sfuVideoClaimable always false · multipartySyncClaimable always false.
 */

import { type GroupMemberForConference } from "./conference-from-group";
import {
  createLabConferenceRoomPorts,
  type ConferenceRoomPorts,
  type ConferenceRoomStatus,
} from "./conference-room-ports";
import { proveGroupsConferenceEndedRefuse } from "./groups-conference-ended-refuse";
import { proveGroupsConferenceRestartAfterLastLeave } from "./groups-conference-restart-after-last-leave";

export type ProveGroupsConferenceEndedRefuseAfterRestartAfterLastLeaveResult = Readonly<{
  ok: boolean;
  sfuVideoClaimable: false;
  multipartySyncClaimable: false;
  refused: boolean;
  room: ConferenceRoomStatus | null;
  detail: string;
}>;

/** Restart after last-leave then ended-room refuse · Pass flags false. */
export const proveGroupsConferenceEndedRefuseAfterRestartAfterLastLeave = (params: Readonly<{
  ports: ConferenceRoomPorts;
  groupId: string;
  members: ReadonlyArray<GroupMemberForConference>;
  startIfNeeded?: boolean;
}>): ProveGroupsConferenceEndedRefuseAfterRestartAfterLastLeaveResult => {
  if (params.members.length < 2) {
    return {
      ok: false,
      sfuVideoClaimable: false,
      multipartySyncClaimable: false,
      refused: false,
      room: params.ports.getStatus(),
      detail: "Need ≥2 members for ended refuse after restart after last leave · SFU video Pass not claimed · ≠ multiparty sync Pass",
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
      refused: false,
      room: restarted.room,
      detail: `${restarted.detail} · ended refuse after restart after last leave refused`,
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
      ? "Conference ended refuse after restart after last leave · SFU video Pass not claimed · ≠ multiparty sync Pass"
      : `${ended.detail} · ended refuse after restart after last leave incomplete`,
  };
};

export type GroupsConferenceEndedRefuseAfterRestartAfterLastLeaveSoakResult = Readonly<{
  ok: boolean;
  classification: "Landed" | "Blocked";
  sfuVideoClaimable: false;
  multipartySyncClaimable: false;
  refused: boolean;
  detail: string;
}>;

/** Lab soak: start (≥2) → last-leave end → restart → end → refuse join · Pass flags stay false. */
export const runGroupsConferenceEndedRefuseAfterRestartAfterLastLeaveSoak = (): GroupsConferenceEndedRefuseAfterRestartAfterLastLeaveSoakResult => {
  const ports = createLabConferenceRoomPorts();
  const members = [
    { memberPubkey: "aa".repeat(32) },
    { memberPubkey: "bb".repeat(32) },
  ];
  const proved = proveGroupsConferenceEndedRefuseAfterRestartAfterLastLeave({
    ports,
    groupId: "r5ae-group",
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
