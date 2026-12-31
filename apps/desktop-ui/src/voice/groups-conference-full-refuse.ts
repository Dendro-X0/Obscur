/**
 * R5w — Groups conference full-room refuse join prove.
 * sfuVideoClaimable always false · multipartySyncClaimable always false.
 */

import { startConferenceFromGroupMembers, type GroupMemberForConference } from "./conference-from-group";
import {
  CONFERENCE_MAX_MEMBERS,
  createLabConferenceRoomPorts,
  type ConferenceRoomPorts,
  type ConferenceRoomStatus,
} from "./conference-room-ports";
import { joinGroupsConferenceMember } from "./groups-conference-join-member";

export type ProveGroupsConferenceFullRefuseResult = Readonly<{
  ok: boolean;
  sfuVideoClaimable: false;
  multipartySyncClaimable: false;
  refused: boolean;
  room: ConferenceRoomStatus | null;
  detail: string;
}>;

const OVERFLOW_PEER = "ff".repeat(32);

/** Prove open full room refuses one more join · Pass flags false. */
export const proveGroupsConferenceFullRefuse = (params: Readonly<{
  ports: ConferenceRoomPorts;
  groupId: string;
  members: ReadonlyArray<GroupMemberForConference>;
  startIfNeeded?: boolean;
}>): ProveGroupsConferenceFullRefuseResult => {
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
    return {
      ok: false,
      sfuVideoClaimable: false,
      multipartySyncClaimable: false,
      refused: false,
      room,
      detail: "No open conference · SFU video Pass not claimed · ≠ multiparty sync Pass",
    };
  }

  if (room.memberPeerIds.length < CONFERENCE_MAX_MEMBERS) {
    const seated = new Set(room.memberPeerIds);
    for (const row of params.members) {
      const peer = row.memberPubkey.trim().toLowerCase();
      if (!peer || seated.has(peer)) {
        continue;
      }
      const joined = joinGroupsConferenceMember({ ports: params.ports, peerId: peer });
      if (!joined.ok || !joined.room) {
        return {
          ok: false,
          sfuVideoClaimable: false,
          multipartySyncClaimable: false,
          refused: false,
          room: joined.room,
          detail: `${joined.detail} · full-room fill incomplete`,
        };
      }
      room = joined.room;
      seated.add(peer);
      if (room.memberPeerIds.length >= CONFERENCE_MAX_MEMBERS) {
        break;
      }
    }
  }

  room = params.ports.getStatus();
  if (!room || room.phase !== "open" || room.memberPeerIds.length < CONFERENCE_MAX_MEMBERS) {
    return {
      ok: false,
      sfuVideoClaimable: false,
      multipartySyncClaimable: false,
      refused: false,
      room,
      detail: `Need ${CONFERENCE_MAX_MEMBERS} seated for full refuse · SFU video Pass not claimed · ≠ multiparty sync Pass`,
    };
  }

  const overflow = room.memberPeerIds.includes(OVERFLOW_PEER)
    ? "ee".repeat(32)
    : OVERFLOW_PEER;
  const attempt = joinGroupsConferenceMember({ ports: params.ports, peerId: overflow });
  const after = params.ports.getStatus();
  const refused = attempt.ok === false
    && after?.phase === "open"
    && after.memberPeerIds.length === CONFERENCE_MAX_MEMBERS
    && !after.memberPeerIds.includes(overflow);

  return {
    ok: refused,
    sfuVideoClaimable: false,
    multipartySyncClaimable: false,
    refused,
    room: after,
    detail: refused
      ? `Conference full refuse proved · N=${CONFERENCE_MAX_MEMBERS} · SFU video Pass not claimed · ≠ multiparty sync Pass`
      : `Conference full refuse incomplete · SFU video Pass not claimed · ≠ multiparty sync Pass`,
  };
};

export type GroupsConferenceFullRefuseSoakResult = Readonly<{
  ok: boolean;
  classification: "Landed" | "Blocked";
  sfuVideoClaimable: false;
  multipartySyncClaimable: false;
  refused: boolean;
  detail: string;
}>;

/** Lab soak: start with 4 → refuse 5th · Pass flags stay false. */
export const runGroupsConferenceFullRefuseSoak = (): GroupsConferenceFullRefuseSoakResult => {
  const ports = createLabConferenceRoomPorts();
  const members = [
    { memberPubkey: "aa".repeat(32) },
    { memberPubkey: "bb".repeat(32) },
    { memberPubkey: "cc".repeat(32) },
    { memberPubkey: "dd".repeat(32) },
  ];
  const proved = proveGroupsConferenceFullRefuse({
    ports,
    groupId: "r5w-group",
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
