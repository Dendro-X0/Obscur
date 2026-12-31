/**
 * R5ak — Groups conference full-refuse after restart-after-last-leave-end-after-restart-after-last-leave prove.
 * sfuVideoClaimable always false · multipartySyncClaimable always false.
 */

import { type GroupMemberForConference } from "./conference-from-group";
import {
  CONFERENCE_MAX_MEMBERS,
  createLabConferenceRoomPorts,
  type ConferenceRoomPorts,
  type ConferenceRoomStatus,
} from "./conference-room-ports";
import { proveGroupsConferenceFullRefuse } from "./groups-conference-full-refuse";
import { proveGroupsConferenceRestartAfterLastLeaveEndAfterRestartAfterLastLeave } from "./groups-conference-restart-after-last-leave-end-after-restart-after-last-leave";

export type ProveGroupsConferenceFullRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveResult = Readonly<{
  ok: boolean;
  sfuVideoClaimable: false;
  multipartySyncClaimable: false;
  refused: boolean;
  room: ConferenceRoomStatus | null;
  detail: string;
}>;

/** Double-restart path then full-room refuse · Pass flags false. */
export const proveGroupsConferenceFullRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave = (params: Readonly<{
  ports: ConferenceRoomPorts;
  groupId: string;
  members: ReadonlyArray<GroupMemberForConference>;
  startIfNeeded?: boolean;
}>): ProveGroupsConferenceFullRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveResult => {
  if (params.members.length < CONFERENCE_MAX_MEMBERS) {
    return {
      ok: false,
      sfuVideoClaimable: false,
      multipartySyncClaimable: false,
      refused: false,
      room: params.ports.getStatus(),
      detail: `Need ≥${CONFERENCE_MAX_MEMBERS} members for full refuse after restart after last-leave end after restart after last leave · SFU video Pass not claimed · ≠ multiparty sync Pass`,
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
      detail: `${restarted.detail} · full refuse after restart after last-leave end after restart after last leave refused`,
    };
  }

  const full = proveGroupsConferenceFullRefuse({
    ports: params.ports,
    groupId: params.groupId,
    members: params.members,
  });
  const ok = full.ok === true && full.refused === true;

  return {
    ok,
    sfuVideoClaimable: false,
    multipartySyncClaimable: false,
    refused: ok,
    room: full.room,
    detail: ok
      ? `Conference full refuse after restart after last-leave end after restart after last leave · N=${CONFERENCE_MAX_MEMBERS} · SFU video Pass not claimed · ≠ multiparty sync Pass`
      : `${full.detail} · full refuse after restart after last-leave end after restart after last leave incomplete`,
  };
};

export type GroupsConferenceFullRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveSoakResult = Readonly<{
  ok: boolean;
  classification: "Landed" | "Blocked";
  sfuVideoClaimable: false;
  multipartySyncClaimable: false;
  refused: boolean;
  detail: string;
}>;

/** Lab soak: start (4) → last-leave → restart → last-leave → restart → refuse 5th · Pass flags stay false. */
export const runGroupsConferenceFullRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveSoak = (): GroupsConferenceFullRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveSoakResult => {
  const ports = createLabConferenceRoomPorts();
  const members = [
    { memberPubkey: "aa".repeat(32) },
    { memberPubkey: "bb".repeat(32) },
    { memberPubkey: "cc".repeat(32) },
    { memberPubkey: "dd".repeat(32) },
  ];
  const proved = proveGroupsConferenceFullRefuseAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave({
    ports,
    groupId: "r5ak-group",
    members,
    startIfNeeded: true,
  });
  if (
    !proved.ok
    || proved.refused !== true
    || proved.room?.memberPeerIds.length !== CONFERENCE_MAX_MEMBERS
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
