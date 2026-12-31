/**
 * R5x — Groups conference ended-room refuse join prove.
 * sfuVideoClaimable always false · multipartySyncClaimable always false.
 */

import { startConferenceFromGroupMembers, type GroupMemberForConference } from "./conference-from-group";
import {
  createLabConferenceRoomPorts,
  type ConferenceRoomPorts,
  type ConferenceRoomStatus,
} from "./conference-room-ports";
import { endGroupsConference } from "./groups-conference-end";
import { joinGroupsConferenceMember } from "./groups-conference-join-member";

export type ProveGroupsConferenceEndedRefuseResult = Readonly<{
  ok: boolean;
  sfuVideoClaimable: false;
  multipartySyncClaimable: false;
  refused: boolean;
  room: ConferenceRoomStatus | null;
  detail: string;
}>;

const OVERFLOW_PEER = "ff".repeat(32);

/** Prove ended room refuses join · Pass flags false. */
export const proveGroupsConferenceEndedRefuse = (params: Readonly<{
  ports: ConferenceRoomPorts;
  groupId: string;
  members: ReadonlyArray<GroupMemberForConference>;
  startIfNeeded?: boolean;
}>): ProveGroupsConferenceEndedRefuseResult => {
  let room = params.ports.getStatus();
  if ((!room || room.phase !== "open") && params.startIfNeeded) {
    const started = startConferenceFromGroupMembers({
      ports: params.ports,
      groupId: params.groupId,
      members: params.members,
    });
    if (!started.ok || started.room?.phase !== "open") {
      return {
        ok: false,
        sfuVideoClaimable: false,
        multipartySyncClaimable: false,
        refused: false,
        room: started.room,
        detail: started.detail,
      };
    }
    room = started.room;
  }

  if (!room || room.phase !== "open") {
    if (room?.phase === "ended") {
      // Already ended — fall through to join refuse.
    } else {
      return {
        ok: false,
        sfuVideoClaimable: false,
        multipartySyncClaimable: false,
        refused: false,
        room,
        detail: "No open conference to end · SFU video Pass not claimed · ≠ multiparty sync Pass",
      };
    }
  }

  if (room?.phase === "open") {
    const ended = endGroupsConference({ ports: params.ports });
    if (!ended.ok || ended.room?.phase !== "ended") {
      return {
        ok: false,
        sfuVideoClaimable: false,
        multipartySyncClaimable: false,
        refused: false,
        room: ended.room,
        detail: `${ended.detail} · ended refuse incomplete`,
      };
    }
    room = ended.room;
  }

  const overflow = room?.memberPeerIds.includes(OVERFLOW_PEER)
    ? "ee".repeat(32)
    : OVERFLOW_PEER;
  const attempt = joinGroupsConferenceMember({ ports: params.ports, peerId: overflow });
  const after = params.ports.getStatus();
  const refused = attempt.ok === false
    && after?.phase === "ended"
    && !after.memberPeerIds.includes(overflow);

  return {
    ok: refused,
    sfuVideoClaimable: false,
    multipartySyncClaimable: false,
    refused,
    room: after,
    detail: refused
      ? "Conference ended refuse proved · SFU video Pass not claimed · ≠ multiparty sync Pass"
      : "Conference ended refuse incomplete · SFU video Pass not claimed · ≠ multiparty sync Pass",
  };
};

export type GroupsConferenceEndedRefuseSoakResult = Readonly<{
  ok: boolean;
  classification: "Landed" | "Blocked";
  sfuVideoClaimable: false;
  multipartySyncClaimable: false;
  refused: boolean;
  detail: string;
}>;

/** Lab soak: start (≥2) → end → refuse join · Pass flags stay false. */
export const runGroupsConferenceEndedRefuseSoak = (): GroupsConferenceEndedRefuseSoakResult => {
  const ports = createLabConferenceRoomPorts();
  const members = [
    { memberPubkey: "aa".repeat(32) },
    { memberPubkey: "bb".repeat(32) },
  ];
  const proved = proveGroupsConferenceEndedRefuse({
    ports,
    groupId: "r5x-group",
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
