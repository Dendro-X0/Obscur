/**
 * R5g — small-group voice conference room ports (N≤4).
 * Membership + mesh flag · ≠ SFU video · ≠ E2EE conference invent.
 */

export const CONFERENCE_MAX_MEMBERS = 4 as const;

export type ConferenceRoomPhase = "idle" | "open" | "ended";

export type ConferenceRoomStatus = Readonly<{
  roomId: string;
  memberPeerIds: ReadonlyArray<string>;
  maxMembers: typeof CONFERENCE_MAX_MEMBERS;
  phase: ConferenceRoomPhase;
  /** True when 3-peer audio mesh soak / inject Pass. */
  mediaMeshOk: boolean;
  sinceUnixMs: number;
}>;

export type ConferenceRoomPorts = Readonly<{
  getStatus: () => ConferenceRoomStatus | null;
  createRoom: (params: Readonly<{ roomId: string; hostPeerId: string }>) => ConferenceRoomStatus;
  join: (params: Readonly<{ peerId: string }>) => ConferenceRoomStatus;
  leave: (params: Readonly<{ peerId: string }>) => ConferenceRoomStatus | null;
  setMediaMeshOk: (ok: boolean) => ConferenceRoomStatus | null;
  endRoom: () => void;
}>;

const normalizePeer = (value: string): string => value.trim().toLowerCase();

export const createLabConferenceRoomPorts = (): ConferenceRoomPorts => {
  let status: ConferenceRoomStatus | null = null;

  return {
    getStatus: () => status,
    createRoom: ({ roomId, hostPeerId }) => {
      const host = normalizePeer(hostPeerId);
      const id = roomId.trim();
      if (!id || !host) {
        throw new Error("conference_room_ids_required");
      }
      status = {
        roomId: id,
        memberPeerIds: [host],
        maxMembers: CONFERENCE_MAX_MEMBERS,
        phase: "open",
        mediaMeshOk: false,
        sinceUnixMs: Date.now(),
      };
      return status;
    },
    join: ({ peerId }) => {
      if (!status || status.phase !== "open") {
        throw new Error("conference_room_not_open");
      }
      const peer = normalizePeer(peerId);
      if (!peer) {
        throw new Error("conference_peer_required");
      }
      if (status.memberPeerIds.includes(peer)) {
        return status;
      }
      if (status.memberPeerIds.length >= CONFERENCE_MAX_MEMBERS) {
        throw new Error("conference_room_full");
      }
      status = {
        ...status,
        memberPeerIds: [...status.memberPeerIds, peer],
        sinceUnixMs: Date.now(),
      };
      return status;
    },
    leave: ({ peerId }) => {
      if (!status || status.phase !== "open") {
        return status;
      }
      const peer = normalizePeer(peerId);
      const next = status.memberPeerIds.filter((id) => id !== peer);
      if (next.length === 0) {
        status = {
          ...status,
          memberPeerIds: [],
          phase: "ended",
          mediaMeshOk: false,
          sinceUnixMs: Date.now(),
        };
        return status;
      }
      status = {
        ...status,
        memberPeerIds: next,
        mediaMeshOk: next.length >= 3 ? status.mediaMeshOk : false,
        sinceUnixMs: Date.now(),
      };
      return status;
    },
    setMediaMeshOk: (ok) => {
      if (!status || status.phase !== "open") {
        return status;
      }
      if (ok && status.memberPeerIds.length < 3) {
        throw new Error("conference_mesh_needs_three");
      }
      status = {
        ...status,
        mediaMeshOk: ok === true,
        sinceUnixMs: Date.now(),
      };
      return status;
    },
    endRoom: () => {
      if (!status) {
        return;
      }
      status = {
        ...status,
        phase: "ended",
        mediaMeshOk: false,
        sinceUnixMs: Date.now(),
      };
    },
  };
};

export const conferenceClaimableFromRoom = (
  room: ConferenceRoomStatus | null | undefined,
): boolean => (
  room?.phase === "open"
  && room.memberPeerIds.length >= 3
  && room.mediaMeshOk === true
);
