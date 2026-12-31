/**
 * R5u — Groups conference join-member prove.
 * sfuVideoClaimable always false · multipartySyncClaimable always false.
 */

import { startConferenceFromGroupMembers } from "./conference-from-group";
import {
  CONFERENCE_MAX_MEMBERS,
  createLabConferenceRoomPorts,
  type ConferenceRoomPorts,
  type ConferenceRoomStatus,
} from "./conference-room-ports";

export type JoinGroupsConferenceMemberResult = Readonly<{
  ok: boolean;
  sfuVideoClaimable: false;
  multipartySyncClaimable: false;
  room: ConferenceRoomStatus | null;
  joinedPeerId: string | null;
  detail: string;
}>;

const normalizePeer = (value: string): string => value.trim().toLowerCase();

/** Join one peer into an open conference · Pass flags false. */
export const joinGroupsConferenceMember = (params: Readonly<{
  ports: ConferenceRoomPorts;
  peerId: string;
}>): JoinGroupsConferenceMemberResult => {
  const peer = normalizePeer(params.peerId);
  const before = params.ports.getStatus();
  if (!before || before.phase !== "open") {
    return {
      ok: false,
      sfuVideoClaimable: false,
      multipartySyncClaimable: false,
      room: before,
      joinedPeerId: null,
      detail: "No open conference to join · SFU video Pass not claimed · ≠ multiparty sync Pass",
    };
  }
  if (!peer) {
    return {
      ok: false,
      sfuVideoClaimable: false,
      multipartySyncClaimable: false,
      room: before,
      joinedPeerId: null,
      detail: "Peer id required · SFU video Pass not claimed · ≠ multiparty sync Pass",
    };
  }
  if (before.memberPeerIds.includes(peer)) {
    return {
      ok: false,
      sfuVideoClaimable: false,
      multipartySyncClaimable: false,
      room: before,
      joinedPeerId: null,
      detail: "Peer already seated · SFU video Pass not claimed · ≠ multiparty sync Pass",
    };
  }
  if (before.memberPeerIds.length >= CONFERENCE_MAX_MEMBERS) {
    return {
      ok: false,
      sfuVideoClaimable: false,
      multipartySyncClaimable: false,
      room: before,
      joinedPeerId: null,
      detail: "Conference full · SFU video Pass not claimed · ≠ multiparty sync Pass",
    };
  }

  try {
    const room = params.ports.join({ peerId: peer });
    const ok = room.phase === "open" && room.memberPeerIds.includes(peer);
    return {
      ok,
      sfuVideoClaimable: false,
      multipartySyncClaimable: false,
      room,
      joinedPeerId: ok ? peer : null,
      detail: ok
        ? `Conference member joined · ${peer.slice(0, 8)}… · SFU video Pass not claimed · ≠ multiparty sync Pass`
        : "Conference join incomplete · SFU video Pass not claimed · ≠ multiparty sync Pass",
    };
  } catch (error) {
    return {
      ok: false,
      sfuVideoClaimable: false,
      multipartySyncClaimable: false,
      room: params.ports.getStatus(),
      joinedPeerId: null,
      detail: error instanceof Error
        ? `${error.message} · SFU video Pass not claimed · ≠ multiparty sync Pass`
        : "Conference join failed · SFU video Pass not claimed · ≠ multiparty sync Pass",
    };
  }
};

/** First candidate not already seated in an open room. */
export const pickConferenceJoinPeerId = (
  room: ConferenceRoomStatus | null | undefined,
  candidates: ReadonlyArray<string>,
): string | null => {
  if (!room || room.phase !== "open" || room.memberPeerIds.length >= CONFERENCE_MAX_MEMBERS) {
    return null;
  }
  const seated = new Set(room.memberPeerIds);
  for (const raw of candidates) {
    const peer = normalizePeer(raw);
    if (peer && !seated.has(peer)) {
      return peer;
    }
  }
  return null;
};

export type GroupsConferenceJoinMemberSoakResult = Readonly<{
  ok: boolean;
  classification: "Landed" | "Blocked";
  sfuVideoClaimable: false;
  multipartySyncClaimable: false;
  detail: string;
}>;

/** Lab soak: start (≥2) → join one more → prove seated · Pass flags stay false. */
export const runGroupsConferenceJoinMemberSoak = (): GroupsConferenceJoinMemberSoakResult => {
  const ports = createLabConferenceRoomPorts();
  const host = "aa".repeat(32);
  const second = "bb".repeat(32);
  const joiner = "cc".repeat(32);
  const started = startConferenceFromGroupMembers({
    ports,
    groupId: "r5u-group",
    members: [
      { memberPubkey: host },
      { memberPubkey: second },
    ],
  });
  if (!started.ok || started.room?.phase !== "open") {
    return {
      ok: false,
      classification: "Blocked",
      sfuVideoClaimable: false,
      multipartySyncClaimable: false,
      detail: started.detail,
    };
  }

  const joined = joinGroupsConferenceMember({ ports, peerId: joiner });
  if (
    !joined.ok
    || joined.room?.phase !== "open"
    || !joined.room.memberPeerIds.includes(joiner)
    || joined.room.memberPeerIds.length !== 3
    || joined.sfuVideoClaimable !== false
    || joined.multipartySyncClaimable !== false
  ) {
    return {
      ok: false,
      classification: "Blocked",
      sfuVideoClaimable: false,
      multipartySyncClaimable: false,
      detail: joined.detail,
    };
  }

  return {
    ok: true,
    classification: "Landed",
    sfuVideoClaimable: false,
    multipartySyncClaimable: false,
    detail: joined.detail,
  };
};
