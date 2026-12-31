/**
 * GA5b — SFU video live L3 soak (env-gated).
 * Reuses live operator probe + camera/live prove · ≠ invent SFU Pass without named ask.
 */

import { runSfuL3CameraLiveProve } from "./sfu-l3-camera-live-prove";
import {
  isLabOnlySfuOperatorUrl,
  probeLiveSfuOperator,
} from "./sfu-live-operator-probe";

export type Ga5SfuVideoL3Matrix = Readonly<{
  harnessReady: true;
  envFlagPresent: boolean;
  namedAskPresent: boolean;
  operatorUrlPresent: boolean;
  labOnlyOperator: boolean;
  liveOperatorOk: boolean;
  cameraAcquireOk: boolean;
  videoSessionReady: boolean;
  tipParentsRetained: true;
  honestyNotSfuPass: true;
}>;

export type Ga5SfuVideoL3SoakResult = Readonly<{
  ok: boolean;
  classification: "Pass" | "Partial" | "Blocked";
  blockReason: "operator" | "network" | "sfu_env" | null;
  liveOperatorL3Ok: boolean;
  /** True only when live Pass + OBSCUR_SFU_LIVE_NAMED_ASK=1. */
  sfuVideoClaimable: boolean;
  tipRetained: true;
  passBarRetained: true;
  cameraLiveTipRetained: true;
  labLocalAsLive: false;
  e2eeInvent: false;
  gaClaimable: false;
  matrix: Ga5SfuVideoL3Matrix;
  detail: string;
  operatorHost: string | null;
  liveReasonCode: string | null;
  proveDetail: string | null;
}>;

const readEnv = (key: string): string | null => {
  try {
    const value = (globalThis as { process?: { env?: Record<string, string | undefined> } })
      .process?.env?.[key];
    const trimmed = typeof value === "string" ? value.trim() : "";
    return trimmed.length > 0 ? trimmed : null;
  } catch {
    return null;
  }
};

const hostOf = (url: string | null): string | null => {
  if (!url) {
    return null;
  }
  try {
    return new URL(url).hostname;
  } catch {
    return null;
  }
};

const baseMatrix = (params: Readonly<{
  envFlagPresent: boolean;
  namedAskPresent: boolean;
  operatorUrlPresent: boolean;
  labOnlyOperator: boolean;
  liveOperatorOk: boolean;
  cameraAcquireOk: boolean;
  videoSessionReady: boolean;
}>): Ga5SfuVideoL3Matrix => ({
  harnessReady: true,
  envFlagPresent: params.envFlagPresent,
  namedAskPresent: params.namedAskPresent,
  operatorUrlPresent: params.operatorUrlPresent,
  labOnlyOperator: params.labOnlyOperator,
  liveOperatorOk: params.liveOperatorOk,
  cameraAcquireOk: params.cameraAcquireOk,
  videoSessionReady: params.videoSessionReady,
  tipParentsRetained: true,
  honestyNotSfuPass: true,
});

/**
 * GA5b soak. Default (no OBSCUR_SFU_LIVE) → Blocked harness Ready.
 * Live attempt probes operator URL + camera/live prove · claimable only under LIVE_NAMED_ASK + green.
 */
export const runGa5SfuVideoL3Soak = async (
  fetchImpl?: typeof fetch,
): Promise<Ga5SfuVideoL3SoakResult> => {
  const envFlagPresent = readEnv("OBSCUR_SFU_LIVE") === "1";
  const namedAskPresent = readEnv("OBSCUR_SFU_LIVE_NAMED_ASK") === "1";
  const operatorUrl = readEnv("OBSCUR_SFU_OPERATOR_URL");

  if (!envFlagPresent) {
    return {
      ok: false,
      classification: "Blocked",
      blockReason: "operator",
      liveOperatorL3Ok: false,
      sfuVideoClaimable: false,
      tipRetained: true,
      passBarRetained: true,
      cameraLiveTipRetained: true,
      labLocalAsLive: false,
      e2eeInvent: false,
      gaClaimable: false,
      matrix: baseMatrix({
        envFlagPresent: false,
        namedAskPresent,
        operatorUrlPresent: Boolean(operatorUrl),
        labOnlyOperator: operatorUrl ? isLabOnlySfuOperatorUrl(operatorUrl) : false,
        liveOperatorOk: false,
        cameraAcquireOk: false,
        videoSessionReady: false,
      }),
      detail:
        "OBSCUR_SFU_LIVE unset — harness READY; GA5b needs live operator SFU + camera · invent false",
      operatorHost: hostOf(operatorUrl),
      liveReasonCode: null,
      proveDetail: null,
    };
  }

  if (!operatorUrl) {
    return {
      ok: false,
      classification: "Blocked",
      blockReason: "operator",
      liveOperatorL3Ok: false,
      sfuVideoClaimable: false,
      tipRetained: true,
      passBarRetained: true,
      cameraLiveTipRetained: true,
      labLocalAsLive: false,
      e2eeInvent: false,
      gaClaimable: false,
      matrix: baseMatrix({
        envFlagPresent: true,
        namedAskPresent,
        operatorUrlPresent: false,
        labOnlyOperator: false,
        liveOperatorOk: false,
        cameraAcquireOk: false,
        videoSessionReady: false,
      }),
      detail:
        "OBSCUR_SFU_OPERATOR_URL missing — live SFU URL owed (not sfu.lab.local) · invent false",
      operatorHost: null,
      liveReasonCode: "missing_url",
      proveDetail: null,
    };
  }

  if (isLabOnlySfuOperatorUrl(operatorUrl)) {
    return {
      ok: false,
      classification: "Blocked",
      blockReason: "operator",
      liveOperatorL3Ok: false,
      sfuVideoClaimable: false,
      tipRetained: true,
      passBarRetained: true,
      cameraLiveTipRetained: true,
      labLocalAsLive: false,
      e2eeInvent: false,
      gaClaimable: false,
      matrix: baseMatrix({
        envFlagPresent: true,
        namedAskPresent,
        operatorUrlPresent: true,
        labOnlyOperator: true,
        liveOperatorOk: false,
        cameraAcquireOk: false,
        videoSessionReady: false,
      }),
      detail:
        "Operator URL is lab-only — live L3 Incomplete · lab.local ≠ Pass · invent false",
      operatorHost: hostOf(operatorUrl),
      liveReasonCode: "lab_only",
      proveDetail: null,
    };
  }

  const live = await probeLiveSfuOperator({
    operatorUrl,
    fetchImpl,
  });

  if (!live.live) {
    const networkish = live.reasonCode === "unreachable" || live.reasonCode === "bad_response";
    return {
      ok: false,
      classification: "Blocked",
      blockReason: networkish ? "network" : "operator",
      liveOperatorL3Ok: false,
      sfuVideoClaimable: false,
      tipRetained: true,
      passBarRetained: true,
      cameraLiveTipRetained: true,
      labLocalAsLive: false,
      e2eeInvent: false,
      gaClaimable: false,
      matrix: baseMatrix({
        envFlagPresent: true,
        namedAskPresent,
        operatorUrlPresent: true,
        labOnlyOperator: live.labOnly,
        liveOperatorOk: false,
        cameraAcquireOk: false,
        videoSessionReady: false,
      }),
      detail: `Live SFU probe failed (${live.reasonCode}) · ${live.detail} · invent false`,
      operatorHost: hostOf(operatorUrl),
      liveReasonCode: live.reasonCode,
      proveDetail: null,
    };
  }

  const prove = await runSfuL3CameraLiveProve({
    operatorUrl,
    fetchImpl,
  });

  const liveOperatorL3Ok = prove.live.live === true
    && prove.cameraAcquireOk === true
    && prove.videoSessionReady === true;

  if (!liveOperatorL3Ok) {
    const sfuEnv = prove.live.live && (!prove.cameraAcquireOk || !prove.videoSessionReady);
    return {
      ok: false,
      classification: prove.readiness.classification === "Blocked" ? "Blocked" : "Partial",
      blockReason: sfuEnv ? "sfu_env" : "operator",
      liveOperatorL3Ok: false,
      sfuVideoClaimable: false,
      tipRetained: true,
      passBarRetained: true,
      cameraLiveTipRetained: true,
      labLocalAsLive: false,
      e2eeInvent: false,
      gaClaimable: false,
      matrix: baseMatrix({
        envFlagPresent: true,
        namedAskPresent,
        operatorUrlPresent: true,
        labOnlyOperator: prove.live.labOnly,
        liveOperatorOk: prove.live.live,
        cameraAcquireOk: prove.cameraAcquireOk,
        videoSessionReady: prove.videoSessionReady,
      }),
      detail:
        `GA5b Incomplete/Blocked — live=${prove.live.live} camera=${prove.cameraAcquireOk} `
        + `session=${prove.videoSessionReady} · invent false · ${prove.detail}`,
      operatorHost: hostOf(operatorUrl),
      liveReasonCode: prove.live.reasonCode,
      proveDetail: prove.detail,
    };
  }

  if (!namedAskPresent) {
    return {
      ok: true,
      classification: "Partial",
      blockReason: null,
      liveOperatorL3Ok: true,
      sfuVideoClaimable: false,
      tipRetained: true,
      passBarRetained: true,
      cameraLiveTipRetained: true,
      labLocalAsLive: false,
      e2eeInvent: false,
      gaClaimable: false,
      matrix: baseMatrix({
        envFlagPresent: true,
        namedAskPresent: false,
        operatorUrlPresent: true,
        labOnlyOperator: false,
        liveOperatorOk: true,
        cameraAcquireOk: true,
        videoSessionReady: true,
      }),
      detail:
        "GA5b live SFU path green · marketing needs OBSCUR_SFU_LIVE_NAMED_ASK=1 · sfuVideoClaimable false",
      operatorHost: hostOf(operatorUrl),
      liveReasonCode: prove.live.reasonCode,
      proveDetail: prove.detail,
    };
  }

  return {
    ok: true,
    classification: "Pass",
    blockReason: null,
    liveOperatorL3Ok: true,
    sfuVideoClaimable: true,
    tipRetained: true,
    passBarRetained: true,
    cameraLiveTipRetained: true,
    labLocalAsLive: false,
    e2eeInvent: false,
    gaClaimable: false,
    matrix: baseMatrix({
      envFlagPresent: true,
      namedAskPresent: true,
      operatorUrlPresent: true,
      labOnlyOperator: false,
      liveOperatorOk: true,
      cameraAcquireOk: true,
      videoSessionReady: true,
    }),
    detail:
      "GA5b Pass — live operator SFU + camera + session under LIVE_NAMED_ASK · GA5c stamp owed · gaClaimable false",
    operatorHost: hostOf(operatorUrl),
    liveReasonCode: prove.live.reasonCode,
    proveDetail: prove.detail,
  };
};
