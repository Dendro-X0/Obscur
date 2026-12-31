/**
 * R5y — Groups conference last-member leave ends prove.
 * sfuVideoClaimable always false · multipartySyncClaimable always false.
 */

import { startConferenceFromGroupMembers, type GroupMemberForConference } from "./conference-from-group";
import {
  createLabConferenceRoomPorts,
  type ConferenceRoomPorts,
  type ConferenceRoomStatus,
} from "./conference-room-ports";
import { leaveGroupsConferenceMember } from "./groups-conference-leave-member";

export type ProveGroupsConferenceLastLeaveEndResult = Readonly<{
  ok: boolean;
  sfuVideoClaimable: false;
  multipartySyncClaimable: false;
  ended: boolean;
  room: ConferenceRoomStatus | null;
  detail: string;
}>;

/** Leave every seated peer until phase ended · Pass flags false. */
export const proveGroupsConferenceLastLeaveEnd = (params: Readonly<{
  ports: ConferenceRoomPorts;
  groupId: string;
  members: ReadonlyArray<GroupMemberForConference>;
  startIfNeeded?: boolean;
}>): ProveGroupsConferenceLastLeaveEndResult => {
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
        ended: false,
        room: started.room,
        detail: started.detail,
      };
    }
    room = started.room;
  }

  if (!room || room.phase !== "open" || room.memberPeerIds.length < 1) {
    return {
      ok: false,
      sfuVideoClaimable: false,
      multipartySyncClaimable: false,
      ended: room?.phase === "ended",
      room,
      detail: "No open conference with seated peers · SFU video Pass not claimed · ≠ multiparty sync Pass",
    };
  }

  const seated = [...room.memberPeerIds];
  for (const peerId of seated) {
    const left = leaveGroupsConferenceMember({ ports: params.ports, peerId });
    if (!left.ok) {
      return {
        ok: false,
        sfuVideoClaimable: false,
        multipartySyncClaimable: false,
        ended: false,
        room: left.room,
        detail: `${left.detail} · last-leave end incomplete`,
      };
    }
    room = left.room;
  }

  const after = params.ports.getStatus();
  const ended = after?.phase === "ended"
    && after.memberPeerIds.length === 0;

  return {
    ok: ended,
    sfuVideoClaimable: false,
    multipartySyncClaimable: false,
    ended,
    room: after,
    detail: ended
      ? "Conference last leave ended · SFU video Pass not claimed · ≠ multiparty sync Pass"
      : "Conference last leave end incomplete · SFU video Pass not claimed · ≠ multiparty sync Pass",
  };
};

export type GroupsConferenceLastLeaveEndSoakResult = Readonly<{
  ok: boolean;
  classification: "Landed" | "Blocked";
  sfuVideoClaimable: false;
  multipartySyncClaimable: false;
  ended: boolean;
  detail: string;
}>;

/** Lab soak: start (≥2) → leave all → phase ended · Pass flags stay false. */
export const runGroupsConferenceLastLeaveEndSoak = (): GroupsConferenceLastLeaveEndSoakResult => {
  const ports = createLabConferenceRoomPorts();
  const members = [
    { memberPubkey: "aa".repeat(32) },
    { memberPubkey: "bb".repeat(32) },
  ];
  const proved = proveGroupsConferenceLastLeaveEnd({
    ports,
    groupId: "r5y-group",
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
