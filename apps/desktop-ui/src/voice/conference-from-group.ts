/**
 * R5i — start small-group voice conference from Groups members.
 * ≠ multiparty sync Pass · ≠ SFU video.
 */

import {
  CONFERENCE_MAX_MEMBERS,
  conferenceClaimableFromRoom,
  type ConferenceRoomPorts,
  type ConferenceRoomStatus,
} from "./conference-room-ports";

export type GroupMemberForConference = Readonly<{
  memberPubkey: string;
}>;

export type StartConferenceFromGroupResult = Readonly<{
  ok: boolean;
  room: ConferenceRoomStatus | null;
  conferenceClaimable: boolean;
  detail: string;
}>;

const normalize = (value: string): string => value.trim().toLowerCase();

/**
 * Host is first distinct member (or explicit hostPeerId).
 * Joins remaining distinct members up to N≤4.
 */
export const startConferenceFromGroupMembers = (params: Readonly<{
  ports: ConferenceRoomPorts;
  groupId: string;
  members: ReadonlyArray<GroupMemberForConference>;
  hostPeerId?: string;
  /** When true and ≥3 members seated, mark mesh ok (lab / inject). */
  markMeshOk?: boolean;
}>): StartConferenceFromGroupResult => {
  const groupId = params.groupId.trim();
  if (!groupId) {
    return {
      ok: false,
      room: null,
      conferenceClaimable: false,
      detail: "Group id required · SFU video not claimed",
    };
  }

  const seen = new Set<string>();
  const ordered: string[] = [];
  for (const row of params.members) {
    const peer = normalize(row.memberPubkey);
    if (!peer || seen.has(peer)) {
      continue;
    }
    seen.add(peer);
    ordered.push(peer);
  }

  const hostHint = params.hostPeerId ? normalize(params.hostPeerId) : "";
  const host = hostHint && seen.has(hostHint)
    ? hostHint
    : ordered[0] ?? hostHint;
  if (!host) {
    return {
      ok: false,
      room: null,
      conferenceClaimable: false,
      detail: "Need at least one member · SFU video not claimed",
    };
  }

  if (!seen.has(host)) {
    ordered.unshift(host);
    seen.add(host);
  } else {
    ordered.splice(ordered.indexOf(host), 1);
    ordered.unshift(host);
  }

  if (ordered.length < 2) {
    return {
      ok: false,
      room: null,
      conferenceClaimable: false,
      detail: "Need ≥2 distinct members for conference · SFU video not claimed",
    };
  }

  const seated = ordered.slice(0, CONFERENCE_MAX_MEMBERS);
  const roomId = `group-${groupId}`.slice(0, 64);
  try {
    params.ports.createRoom({ roomId, hostPeerId: seated[0]! });
    for (const peer of seated.slice(1)) {
      params.ports.join({ peerId: peer });
    }
    if (params.markMeshOk === true && seated.length >= 3) {
      params.ports.setMediaMeshOk(true);
    }
  } catch (error) {
    return {
      ok: false,
      room: params.ports.getStatus(),
      conferenceClaimable: false,
      detail: error instanceof Error ? error.message : "Conference start failed",
    };
  }

  const room = params.ports.getStatus();
  const claimable = conferenceClaimableFromRoom(room);
  return {
    ok: room?.phase === "open",
    room,
    conferenceClaimable: claimable,
    detail: claimable
      ? `Conference Pass (small-group voice) from group · ${seated.length} seated · SFU video not claimed · ≠ multiparty sync Pass`
      : `Conference room open · ${seated.length} seated · mesh owed · SFU video not claimed · ≠ multiparty sync Pass`,
  };
};
