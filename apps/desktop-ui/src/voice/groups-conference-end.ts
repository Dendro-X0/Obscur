/**
 * R5r — Groups conference end prove (hang-up).
 * sfuVideoClaimable always false · multipartySyncClaimable always false.
 */

import {
  startConferenceFromGroupMembers,
} from "./conference-from-group";
import {
  createLabConferenceRoomPorts,
  type ConferenceRoomPorts,
  type ConferenceRoomStatus,
} from "./conference-room-ports";

export type EndGroupsConferenceResult = Readonly<{
  ok: boolean;
  sfuVideoClaimable: false;
  multipartySyncClaimable: false;
  room: ConferenceRoomStatus | null;
  detail: string;
}>;

/** End open conference room · prove phase ended · Pass flags false. */
export const endGroupsConference = (params: Readonly<{
  ports: ConferenceRoomPorts;
}>): EndGroupsConferenceResult => {
  const before = params.ports.getStatus();
  if (!before || before.phase !== "open") {
    return {
      ok: false,
      sfuVideoClaimable: false,
      multipartySyncClaimable: false,
      room: before,
      detail: "No open conference to end · SFU video Pass not claimed · ≠ multiparty sync Pass",
    };
  }

  params.ports.endRoom();
  const room = params.ports.getStatus();
  const ok = room?.phase === "ended";

  return {
    ok: ok === true,
    sfuVideoClaimable: false,
    multipartySyncClaimable: false,
    room,
    detail: ok
      ? "Conference ended · SFU video Pass not claimed · ≠ multiparty sync Pass"
      : "Conference end incomplete · SFU video Pass not claimed · ≠ multiparty sync Pass",
  };
};

export type GroupsConferenceEndSoakResult = Readonly<{
  ok: boolean;
  classification: "Landed" | "Blocked";
  sfuVideoClaimable: false;
  multipartySyncClaimable: false;
  detail: string;
}>;

/** Lab soak: start → end → prove ended · Pass flags stay false. */
export const runGroupsConferenceEndSoak = (): GroupsConferenceEndSoakResult => {
  const ports = createLabConferenceRoomPorts();
  const started = startConferenceFromGroupMembers({
    ports,
    groupId: "r5r-group",
    members: [
      { memberPubkey: "aa".repeat(32) },
      { memberPubkey: "bb".repeat(32) },
    ],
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
  if (!ended.ok || ended.sfuVideoClaimable !== false || ended.multipartySyncClaimable !== false) {
    return {
      ok: false,
      classification: "Blocked",
      sfuVideoClaimable: false,
      multipartySyncClaimable: false,
      detail: ended.detail,
    };
  }

  return {
    ok: true,
    classification: "Landed",
    sfuVideoClaimable: false,
    multipartySyncClaimable: false,
    detail: ended.detail,
  };
};
