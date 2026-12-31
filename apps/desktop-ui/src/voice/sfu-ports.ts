/**
 * R5j / R5l — M3 SFU L1 health + join ACL + video session slots (lab / operator URL).
 * sfuVideoClaimable always false · ≠ E2EE conference invent · ≠ SFU video Pass.
 */

export const SFU_HARD_CAP = 8 as const;

export type SfuHealth = "healthy" | "degraded" | "offline";

export type SfuJoinDecision =
  | Readonly<{ ok: true; participantCount: number }>
  | Readonly<{
    ok: false;
    reason:
      | "sfu_offline"
      | "not_accepted_member"
      | "room_full"
      | "already_joined"
      | "peer_required";
  }>;

export type SfuVideoAttachDecision =
  | Readonly<{ ok: true; videoAttachedPeerIds: ReadonlyArray<string> }>
  | Readonly<{
    ok: false;
    reason: "not_joined" | "peer_required" | "room_not_open";
  }>;

export type SfuStatus = Readonly<{
  health: SfuHealth;
  operatorUrl: string | null;
  roomId: string | null;
  participantPeerIds: ReadonlyArray<string>;
  /** R5l — peers with lab video session attached. */
  videoAttachedPeerIds: ReadonlyArray<string>;
  /** ≥2 joined + video attached · still ≠ sfuVideoClaimable. */
  videoSessionReady: boolean;
  hardCap: typeof SFU_HARD_CAP;
  /** Always false until named L3 Pass. */
  sfuVideoClaimable: false;
}>;

export type SfuPorts = Readonly<{
  getStatus: () => SfuStatus;
  getHealth: () => SfuHealth;
  setOperatorUrl: (url: string | null) => void;
  setAcceptedMembers: (peerIds: ReadonlyArray<string>) => void;
  openRoom: (roomId: string) => void;
  canJoin: (peerId: string) => SfuJoinDecision;
  join: (peerId: string) => SfuJoinDecision;
  leave: (peerId: string) => void;
  setVideoAttached: (peerId: string, attached: boolean) => SfuVideoAttachDecision;
  listVideoAttached: () => ReadonlyArray<string>;
}>;

const normalize = (value: string): string => value.trim().toLowerCase();

export type CreateLabSfuPortsParams = Readonly<{
  /** Non-empty URL → healthy; empty → offline. */
  operatorUrl?: string | null;
  /** Force degraded even with URL (lab inject). */
  forceDegraded?: boolean;
}>;

export const createLabSfuPorts = (params?: CreateLabSfuPortsParams): SfuPorts => {
  let operatorUrl = typeof params?.operatorUrl === "string" && params.operatorUrl.trim()
    ? params.operatorUrl.trim()
    : null;
  let forceDegraded = params?.forceDegraded === true;
  let roomId: string | null = null;
  let accepted = new Set<string>();
  let participants: string[] = [];
  let videoAttached = new Set<string>();

  const healthOf = (): SfuHealth => {
    if (!operatorUrl) {
      return "offline";
    }
    return forceDegraded ? "degraded" : "healthy";
  };

  const videoAttachedList = (): string[] => (
    participants.filter((id) => videoAttached.has(id))
  );

  const statusOf = (): SfuStatus => {
    const attached = videoAttachedList();
    return {
      health: healthOf(),
      operatorUrl,
      roomId,
      participantPeerIds: [...participants],
      videoAttachedPeerIds: attached,
      videoSessionReady: attached.length >= 2,
      hardCap: SFU_HARD_CAP,
      sfuVideoClaimable: false,
    };
  };

  const decide = (peerId: string): SfuJoinDecision => {
    const peer = normalize(peerId);
    if (!peer) {
      return { ok: false, reason: "peer_required" };
    }
    if (healthOf() === "offline") {
      return { ok: false, reason: "sfu_offline" };
    }
    if (!accepted.has(peer)) {
      return { ok: false, reason: "not_accepted_member" };
    }
    if (participants.includes(peer)) {
      return { ok: false, reason: "already_joined" };
    }
    if (participants.length >= SFU_HARD_CAP) {
      return { ok: false, reason: "room_full" };
    }
    return { ok: true, participantCount: participants.length + 1 };
  };

  return {
    getStatus: statusOf,
    getHealth: healthOf,
    setOperatorUrl: (url) => {
      operatorUrl = typeof url === "string" && url.trim() ? url.trim() : null;
      forceDegraded = false;
    },
    setAcceptedMembers: (peerIds) => {
      accepted = new Set(peerIds.map(normalize).filter(Boolean));
    },
    openRoom: (id) => {
      roomId = id.trim() || null;
      participants = [];
      videoAttached = new Set();
    },
    canJoin: decide,
    join: (peerId) => {
      const decision = decide(peerId);
      if (!decision.ok) {
        return decision;
      }
      participants = [...participants, normalize(peerId)];
      return { ok: true, participantCount: participants.length };
    },
    leave: (peerId) => {
      const peer = normalize(peerId);
      participants = participants.filter((id) => id !== peer);
      videoAttached.delete(peer);
    },
    setVideoAttached: (peerId, attached) => {
      const peer = normalize(peerId);
      if (!peer) {
        return { ok: false, reason: "peer_required" };
      }
      if (!roomId) {
        return { ok: false, reason: "room_not_open" };
      }
      if (!participants.includes(peer)) {
        return { ok: false, reason: "not_joined" };
      }
      if (attached) {
        videoAttached.add(peer);
      } else {
        videoAttached.delete(peer);
      }
      return { ok: true, videoAttachedPeerIds: videoAttachedList() };
    },
    listVideoAttached: () => videoAttachedList(),
  };
};
