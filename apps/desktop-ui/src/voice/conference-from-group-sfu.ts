/**
 * R5o — Groups conference start chained to SFU video attach.
 * videoSessionReady may become true · sfuVideoClaimable always false.
 */

import {
  startConferenceFromGroupMembers,
  type GroupMemberForConference,
  type StartConferenceFromGroupResult,
} from "./conference-from-group";
import {
  createLabConferenceRoomPorts,
  type ConferenceRoomPorts,
} from "./conference-room-ports";
import { attachConferencePeersToSfuVideo } from "./conference-sfu-video-wire";
import { createLabSfuPorts, type SfuPorts } from "./sfu-ports";

export type StartConferenceFromGroupWithSfuResult = StartConferenceFromGroupResult & Readonly<{
  sfuAttachOk: boolean;
  videoSessionReady: boolean;
  sfuVideoClaimable: false;
}>;

export const startConferenceFromGroupWithSfuVideo = (params: Readonly<{
  ports: ConferenceRoomPorts;
  groupId: string;
  members: ReadonlyArray<GroupMemberForConference>;
  hostPeerId?: string;
  markMeshOk?: boolean;
  sfu?: SfuPorts;
  operatorUrl?: string;
}>): StartConferenceFromGroupWithSfuResult => {
  const started = startConferenceFromGroupMembers({
    ports: params.ports,
    groupId: params.groupId,
    members: params.members,
    hostPeerId: params.hostPeerId,
    markMeshOk: params.markMeshOk,
  });

  if (!started.ok) {
    return {
      ...started,
      sfuAttachOk: false,
      videoSessionReady: false,
      sfuVideoClaimable: false,
    };
  }

  const sfu = params.sfu ?? createLabSfuPorts({
    operatorUrl: params.operatorUrl ?? "https://sfu.lab.local",
  });
  const attached = attachConferencePeersToSfuVideo({
    conference: params.ports,
    sfu,
    operatorUrl: params.operatorUrl ?? sfu.getStatus().operatorUrl ?? "https://sfu.lab.local",
  });

  return {
    ...started,
    sfuAttachOk: attached.ok,
    videoSessionReady: attached.sfu.videoSessionReady,
    sfuVideoClaimable: false,
    detail: attached.ok
      ? `${started.detail} · ${attached.detail}`
      : `${started.detail} · SFU attach owed · ${attached.detail}`,
  };
};

export type GroupsConferenceSfuSoakResult = Readonly<{
  ok: boolean;
  classification: "Landed" | "Blocked";
  sfuVideoClaimable: false;
  videoSessionReady: boolean;
  conferenceClaimable: boolean;
  detail: string;
}>;

/** Lab soak: 2-member group conference → SFU attach · Pass stays false. */
export const runGroupsConferenceSfuAttachSoak = (): GroupsConferenceSfuSoakResult => {
  const ports = createLabConferenceRoomPorts();
  const result = startConferenceFromGroupWithSfuVideo({
    ports,
    groupId: "r5o-group",
    members: [
      { memberPubkey: "aa".repeat(32) },
      { memberPubkey: "bb".repeat(32) },
    ],
  });

  if (!result.ok || !result.sfuAttachOk || !result.videoSessionReady) {
    return {
      ok: false,
      classification: "Blocked",
      sfuVideoClaimable: false,
      videoSessionReady: result.videoSessionReady,
      conferenceClaimable: result.conferenceClaimable,
      detail: result.detail,
    };
  }

  return {
    ok: true,
    classification: "Landed",
    sfuVideoClaimable: false,
    videoSessionReady: true,
    conferenceClaimable: result.conferenceClaimable,
    detail: result.detail,
  };
};
