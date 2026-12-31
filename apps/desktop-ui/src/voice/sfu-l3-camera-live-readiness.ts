/**
 * camera/live SFU L3 readiness — camera + live operator + session attach.
 * Path Landed ≠ SFU video Pass · sfuVideoClaimable always false.
 */

export type SfuL3Classification = "Landed" | "Incomplete" | "Blocked";

export type SfuL3CameraLiveEvidence = Readonly<{
  cameraAcquireOk: boolean;
  liveOperatorOk: boolean;
  labOnlyOperator: boolean;
  operatorUrlPresent: boolean;
  videoSessionReady: boolean;
  liveProbeBlocked: boolean;
}>;

export type SfuL3CameraLiveReadiness = Readonly<{
  cameraOk: boolean;
  liveOk: boolean;
  sessionOk: boolean;
  sfuVideoClaimable: false;
  classification: SfuL3Classification;
  detail: string;
}>;

export const evaluateSfuL3CameraLiveReadiness = (
  evidence: SfuL3CameraLiveEvidence,
): SfuL3CameraLiveReadiness => {
  const cameraOk = evidence.cameraAcquireOk === true;
  const liveOk = evidence.liveOperatorOk === true;
  const sessionOk = evidence.videoSessionReady === true;
  const sfuVideoClaimable = false as const;

  if (evidence.liveProbeBlocked && evidence.operatorUrlPresent && !evidence.labOnlyOperator) {
    return {
      cameraOk,
      liveOk: false,
      sessionOk,
      sfuVideoClaimable,
      classification: "Blocked",
      detail:
        "L3 Blocked — live operator probe failed · ≠ invent SFU video Pass · "
        + `camera=${cameraOk} session=${sessionOk}`,
    };
  }

  if (cameraOk && liveOk && sessionOk) {
    return {
      cameraOk,
      liveOk,
      sessionOk,
      sfuVideoClaimable,
      classification: "Landed",
      detail:
        "L3 path Landed — camera + live SFU + videoSessionReady · sfuVideoClaimable false · ≠ invent SFU video Pass",
    };
  }

  return {
    cameraOk,
    liveOk,
    sessionOk,
    sfuVideoClaimable,
    classification: "Incomplete",
    detail:
      "L3 Incomplete — camera/live SFU/session not all met · ≠ invent SFU video Pass · "
      + `camera=${cameraOk} live=${liveOk} labOnly=${evidence.labOnlyOperator} session=${sessionOk}`,
  };
};
