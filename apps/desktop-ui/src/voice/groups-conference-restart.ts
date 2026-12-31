/**
 * R5s — Groups conference restart-after-end prove.
 * sfuVideoClaimable always false · multipartySyncClaimable always false.
 */

import {
  startConferenceFromGroupMembers,
  type GroupMemberForConference,
} from "./conference-from-group";
import {
  createLabConferenceRoomPorts,
  type ConferenceRoomPorts,
  type ConferenceRoomStatus,
} from "./conference-room-ports";
import { endGroupsConference } from "./groups-conference-end";

export type RestartGroupsConferenceAfterEndResult = Readonly<{
  ok: boolean;
  sfuVideoClaimable: false;
  multipartySyncClaimable: false;
  room: ConferenceRoomStatus | null;
  detail: string;
}>;

/** Restart only when prior room ended · prove open · Pass flags false. */
export const restartGroupsConferenceAfterEnd = (params: Readonly<{
  ports: ConferenceRoomPorts;
  groupId: string;
  members: ReadonlyArray<GroupMemberForConference>;
}>): RestartGroupsConferenceAfterEndResult => {
  const before = params.ports.getStatus();
  if (!before || before.phase !== "ended") {
    return {
      ok: false,
      sfuVideoClaimable: false,
      multipartySyncClaimable: false,
      room: before,
      detail: "Conference must be ended before restart · SFU video Pass not claimed · ≠ multiparty sync Pass",
    };
  }

  const started = startConferenceFromGroupMembers({
    ports: params.ports,
    groupId: params.groupId,
    members: params.members,
  });
  const room = started.room ?? params.ports.getStatus();
  const ok = started.ok === true && room?.phase === "open";

  return {
    ok,
    sfuVideoClaimable: false,
    multipartySyncClaimable: false,
    room,
    detail: ok
      ? "Conference restarted after end · SFU video Pass not claimed · ≠ multiparty sync Pass"
      : `${started.detail} · restart incomplete · SFU video Pass not claimed · ≠ multiparty sync Pass`,
  };
};

export type GroupsConferenceRestartSoakResult = Readonly<{
  ok: boolean;
  classification: "Landed" | "Blocked";
  sfuVideoClaimable: false;
  multipartySyncClaimable: false;
  detail: string;
}>;

/** Lab soak: start → end → restart → prove open · Pass flags stay false. */
export const runGroupsConferenceRestartSoak = (): GroupsConferenceRestartSoakResult => {
  const ports = createLabConferenceRoomPorts();
  const members = [
    { memberPubkey: "aa".repeat(32) },
    { memberPubkey: "bb".repeat(32) },
  ];
  const started = startConferenceFromGroupMembers({
    ports,
    groupId: "r5s-group",
    members,
  });
  if (!started.ok) {
    return {
      ok: false,
      classification: "Blocked",
      sfuVideoClaimable: false,
      multipartySyncClaimable: false,
      detail: started.detail,
    };
  }

  const ended = endGroupsConference({ ports });
  if (!ended.ok || ended.room?.phase !== "ended") {
    return {
      ok: false,
      classification: "Blocked",
      sfuVideoClaimable: false,
      multipartySyncClaimable: false,
      detail: ended.detail,
    };
  }

  const restarted = restartGroupsConferenceAfterEnd({
    ports,
    groupId: "r5s-group",
    members,
  });
  if (
    !restarted.ok
    || restarted.room?.phase !== "open"
    || restarted.sfuVideoClaimable !== false
    || restarted.multipartySyncClaimable !== false
  ) {
    return {
      ok: false,
      classification: "Blocked",
      sfuVideoClaimable: false,
      multipartySyncClaimable: false,
      detail: restarted.detail,
    };
  }

  return {
    ok: true,
    classification: "Landed",
    sfuVideoClaimable: false,
    multipartySyncClaimable: false,
    detail: restarted.detail,
  };
};
