/**
 * R5q — Groups conference roster prove (memberPeerIds ↔ group members).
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

export type ProveGroupsConferenceRosterResult = Readonly<{
  ok: boolean;
  sfuVideoClaimable: false;
  multipartySyncClaimable: false;
  seatedCount: number;
  room: ConferenceRoomStatus | null;
  detail: string;
}>;

const normalize = (value: string): string => value.trim().toLowerCase();

/** Prove open conference roster matches seated group members (≥2). */
export const proveGroupsConferenceRoster = (params: Readonly<{
  ports: ConferenceRoomPorts;
  groupId: string;
  members: ReadonlyArray<GroupMemberForConference>;
  hostPeerId?: string;
  /** When false, require an already-open room instead of starting. */
  startIfNeeded?: boolean;
}>): ProveGroupsConferenceRosterResult => {
  const groupId = params.groupId.trim();
  const expected = new Set<string>();
  for (const row of params.members) {
    const peer = normalize(row.memberPubkey);
    if (peer) expected.add(peer);
  }

  if (!groupId || expected.size < 2) {
    return {
      ok: false,
      sfuVideoClaimable: false,
      multipartySyncClaimable: false,
      seatedCount: 0,
      room: params.ports.getStatus(),
      detail: "Need ≥2 distinct group members · SFU video Pass not claimed · ≠ multiparty sync Pass",
    };
  }

  let room = params.ports.getStatus();
  const startIfNeeded = params.startIfNeeded !== false;
  if ((!room || room.phase !== "open") && startIfNeeded) {
    const started = startConferenceFromGroupMembers({
      ports: params.ports,
      groupId,
      members: params.members,
      hostPeerId: params.hostPeerId,
    });
    if (!started.ok || !started.room) {
      return {
        ok: false,
        sfuVideoClaimable: false,
        multipartySyncClaimable: false,
        seatedCount: started.room?.memberPeerIds.length ?? 0,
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
      seatedCount: 0,
      room,
      detail: "Conference room not open · SFU video Pass not claimed · ≠ multiparty sync Pass",
    };
  }

  const seated = room.memberPeerIds.map(normalize);
  const allFromGroup = seated.every((peer) => expected.has(peer));
  const countOk = seated.length >= 2 && seated.length <= expected.size;
  const ok = allFromGroup && countOk;

  return {
    ok,
    sfuVideoClaimable: false,
    multipartySyncClaimable: false,
    seatedCount: seated.length,
    room,
    detail: ok
      ? `Conference roster proved · ${seated.length} seated match Groups · SFU video Pass not claimed · ≠ multiparty sync Pass`
      : `Conference roster mismatch · SFU video Pass not claimed · ≠ multiparty sync Pass`,
  };
};

export type GroupsConferenceRosterSoakResult = Readonly<{
  ok: boolean;
  classification: "Landed" | "Blocked";
  sfuVideoClaimable: false;
  multipartySyncClaimable: false;
  detail: string;
}>;

/** Lab soak: 2 members → start → prove roster · Pass flags stay false. */
export const runGroupsConferenceRosterSoak = (): GroupsConferenceRosterSoakResult => {
  const ports = createLabConferenceRoomPorts();
  const proved = proveGroupsConferenceRoster({
    ports,
    groupId: "r5q-group",
    members: [
      { memberPubkey: "aa".repeat(32) },
      { memberPubkey: "bb".repeat(32) },
    ],
  });

  if (!proved.ok || proved.sfuVideoClaimable !== false || proved.multipartySyncClaimable !== false) {
    return {
      ok: false,
      classification: "Blocked",
      sfuVideoClaimable: false,
      multipartySyncClaimable: false,
      detail: proved.detail,
    };
  }

  return {
    ok: true,
    classification: "Landed",
    sfuVideoClaimable: false,
    multipartySyncClaimable: false,
    detail: proved.detail,
  };
};
