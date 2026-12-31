/**
 * R5aj — Groups conference leave→rejoin after restart-after-last-leave-end-after-restart-after-last-leave prove.
 * sfuVideoClaimable always false · multipartySyncClaimable always false.
 */

import { type GroupMemberForConference } from "./conference-from-group";
import {
  createLabConferenceRoomPorts,
  type ConferenceRoomPorts,
  type ConferenceRoomStatus,
} from "./conference-room-ports";
import { leaveRejoinGroupsConferenceMember } from "./groups-conference-leave-rejoin";
import { pickConferenceLeavePeerId } from "./groups-conference-leave-member";
import { proveGroupsConferenceRestartAfterLastLeaveEndAfterRestartAfterLastLeave } from "./groups-conference-restart-after-last-leave-end-after-restart-after-last-leave";

export type ProveGroupsConferenceLeaveRejoinAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveResult = Readonly<{
  ok: boolean;
  sfuVideoClaimable: false;
  multipartySyncClaimable: false;
  cycled: boolean;
  peerId: string | null;
  room: ConferenceRoomStatus | null;
  detail: string;
}>;

/** Double-restart path then leave→rejoin one peer · Pass flags false. */
export const proveGroupsConferenceLeaveRejoinAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave = (params: Readonly<{
  ports: ConferenceRoomPorts;
  groupId: string;
  members: ReadonlyArray<GroupMemberForConference>;
  startIfNeeded?: boolean;
}>): ProveGroupsConferenceLeaveRejoinAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveResult => {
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
      cycled: false,
      peerId: null,
      room: restarted.room,
      detail: `${restarted.detail} · leave→rejoin after restart after last-leave end after restart after last leave refused`,
    };
  }

  const peerId = pickConferenceLeavePeerId(restarted.room);
  if (!peerId) {
    return {
      ok: false,
      sfuVideoClaimable: false,
      multipartySyncClaimable: false,
      cycled: false,
      peerId: null,
      room: restarted.room,
      detail: "Need ≥2 seated peers to leave→rejoin · SFU video Pass not claimed · ≠ multiparty sync Pass",
    };
  }

  const cycled = leaveRejoinGroupsConferenceMember({
    ports: params.ports,
    peerId,
  });
  const ok = cycled.ok === true
    && cycled.peerId === peerId
    && cycled.room?.phase === "open"
    && cycled.room.memberPeerIds.includes(peerId);

  return {
    ok,
    sfuVideoClaimable: false,
    multipartySyncClaimable: false,
    cycled: ok,
    peerId: ok ? peerId : null,
    room: cycled.room,
    detail: ok
      ? `Conference leave→rejoin after restart after last-leave end after restart after last leave · ${peerId.slice(0, 8)}… · SFU video Pass not claimed · ≠ multiparty sync Pass`
      : `${cycled.detail} · leave→rejoin after restart after last-leave end after restart after last leave incomplete`,
  };
};

export type GroupsConferenceLeaveRejoinAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveSoakResult = Readonly<{
  ok: boolean;
  classification: "Landed" | "Blocked";
  sfuVideoClaimable: false;
  multipartySyncClaimable: false;
  cycled: boolean;
  detail: string;
}>;

/** Lab soak: start (≥3) → last-leave → restart → last-leave → restart → leave→rejoin · Pass flags stay false. */
export const runGroupsConferenceLeaveRejoinAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveSoak = (): GroupsConferenceLeaveRejoinAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeaveSoakResult => {
  const ports = createLabConferenceRoomPorts();
  const members = [
    { memberPubkey: "aa".repeat(32) },
    { memberPubkey: "bb".repeat(32) },
    { memberPubkey: "cc".repeat(32) },
  ];
  const proved = proveGroupsConferenceLeaveRejoinAfterRestartAfterLastLeaveEndAfterRestartAfterLastLeave({
    ports,
    groupId: "r5aj-group",
    members,
    startIfNeeded: true,
  });
  if (
    !proved.ok
    || proved.cycled !== true
    || proved.room?.phase !== "open"
    || proved.sfuVideoClaimable !== false
    || proved.multipartySyncClaimable !== false
  ) {
    return {
      ok: false,
      classification: "Blocked",
      sfuVideoClaimable: false,
      multipartySyncClaimable: false,
      cycled: proved.cycled,
      detail: proved.detail,
    };
  }
  return {
    ok: true,
    classification: "Landed",
    sfuVideoClaimable: false,
    multipartySyncClaimable: false,
    cycled: true,
    detail: proved.detail,
  };
};
