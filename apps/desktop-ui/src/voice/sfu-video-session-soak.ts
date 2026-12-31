/**
 * R5l — lab SFU video session soak (attach after join).
 * videoSessionReady may become true · sfuVideoClaimable stays false.
 */

import { createLabSfuPorts, type SfuPorts, type SfuStatus } from "./sfu-ports";

export type SfuVideoSessionSoakResult = Readonly<{
  ok: boolean;
  status: SfuStatus;
  sfuVideoClaimable: false;
  detail: string;
}>;

export type RunSfuVideoSessionSoakParams = Readonly<{
  ports?: SfuPorts;
  operatorUrl?: string;
  roomId?: string;
  peers?: ReadonlyArray<string>;
}>;

export const runSfuVideoSessionLabSoak = (
  params?: RunSfuVideoSessionSoakParams,
): SfuVideoSessionSoakResult => {
  const sfu = params?.ports ?? createLabSfuPorts({
    operatorUrl: params?.operatorUrl ?? "https://sfu.lab.local",
  });
  const alice = params?.peers?.[0] ?? "aa".repeat(32);
  const bob = params?.peers?.[1] ?? "bb".repeat(32);
  const roomId = params?.roomId ?? "sfu-video-session-lab";

  sfu.setAcceptedMembers([alice, bob]);
  sfu.openRoom(roomId);

  const joinA = sfu.join(alice);
  const joinB = sfu.join(bob);
  if (!joinA.ok || !joinB.ok) {
    return {
      ok: false,
      status: sfu.getStatus(),
      sfuVideoClaimable: false,
      detail: "join failed · SFU video Pass not claimed",
    };
  }

  const attachA = sfu.setVideoAttached(alice, true);
  const attachB = sfu.setVideoAttached(bob, true);
  const status = sfu.getStatus();

  if (!attachA.ok || !attachB.ok || !status.videoSessionReady) {
    return {
      ok: false,
      status,
      sfuVideoClaimable: false,
      detail: "video session attach incomplete · SFU video Pass not claimed",
    };
  }

  return {
    ok: true,
    status,
    sfuVideoClaimable: false,
    detail:
      "lab video session ready (≥2 attached) · sfuVideoClaimable false · SFU video Pass not claimed",
  };
};
