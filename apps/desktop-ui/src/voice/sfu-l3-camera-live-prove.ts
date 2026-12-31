/**
 * camera/live SFU L3 prove — camera soak + live operator probe + lab attach.
 * Path classification may Landed · sfuVideoClaimable always false · ≠ invent Pass.
 */

import { runCameraUsableSoak, type RunCameraUsableSoakParams } from "./camera-usable-soak";
import { runConferenceSfuVideoWireSoak } from "./conference-sfu-video-wire";
import {
  evaluateSfuL3CameraLiveReadiness,
  type SfuL3CameraLiveReadiness,
} from "./sfu-l3-camera-live-readiness";
import {
  probeLiveSfuOperator,
  type SfuLiveOperatorProbeResult,
} from "./sfu-live-operator-probe";
import type { SfuPorts } from "./sfu-ports";

export type SfuL3CameraLiveProveResult = Readonly<{
  ok: boolean;
  readiness: SfuL3CameraLiveReadiness;
  cameraAcquireOk: boolean;
  live: SfuLiveOperatorProbeResult;
  videoSessionReady: boolean;
  sfuVideoClaimable: false;
  detail: string;
}>;

export type RunSfuL3CameraLiveProveParams = Readonly<{
  ports?: SfuPorts;
  operatorUrl?: string | null;
  camera?: RunCameraUsableSoakParams;
  fetchImpl?: typeof fetch;
  timeoutMs?: number;
  /** Skip lab attach when proving camera/live only (tests). */
  skipLabAttach?: boolean;
}>;

export const runSfuL3CameraLiveProve = async (
  params: RunSfuL3CameraLiveProveParams = {},
): Promise<SfuL3CameraLiveProveResult> => {
  const operatorUrl = params.operatorUrl
    ?? params.ports?.getStatus().operatorUrl
    ?? null;

  const camera = await runCameraUsableSoak(params.camera);
  const live = await probeLiveSfuOperator({
    operatorUrl,
    fetchImpl: params.fetchImpl,
    timeoutMs: params.timeoutMs,
  });

  let videoSessionReady = params.ports?.getStatus().videoSessionReady === true;
  if (!params.skipLabAttach) {
    const proved = runConferenceSfuVideoWireSoak(
      params.ports ? { sfu: params.ports } : undefined,
    );
    videoSessionReady = proved.videoSessionReady;
    // Wire soak injects sfu.lab.local — restore caller's operator URL for honesty.
    if (params.ports) {
      params.ports.setOperatorUrl(operatorUrl);
    }
  }

  const liveProbeBlocked = live.reasonCode === "unreachable"
    || live.reasonCode === "bad_response";

  const readiness = evaluateSfuL3CameraLiveReadiness({
    cameraAcquireOk: camera.cameraAcquireOk,
    liveOperatorOk: live.live,
    labOnlyOperator: live.labOnly,
    operatorUrlPresent: Boolean(live.url),
    videoSessionReady,
    liveProbeBlocked,
  });

  return {
    ok: readiness.classification === "Landed",
    readiness,
    cameraAcquireOk: camera.cameraAcquireOk,
    live,
    videoSessionReady,
    sfuVideoClaimable: false,
    detail:
      `${readiness.detail} · camera=${camera.detail} · live=${live.detail}`,
  };
};
