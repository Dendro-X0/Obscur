/**
 * GA4b — Matrix Olm live L3 soak (env-gated).
 * Wraps MP3f Olm CS to-device · ≠ invent Olm Pass without named ask · dual_login invent false.
 */

import {
  readMp3fOlmCsEnv,
  runMp3fOlmCsToDeviceSoak,
  type Mp3fOlmCsMatrix,
  type Mp3fOlmCsSoakResult,
} from "./mp3f-olm-cs-to-device-soak";

export type Ga4MatrixOlmL3Matrix = Mp3fOlmCsMatrix & Readonly<{
  harnessReady: true;
  envFlagPresent: boolean;
  namedAskPresent: boolean;
  mp3fLinked: boolean;
  productPathParentsRetained: true;
}>;

export type Ga4MatrixOlmL3SoakResult = Readonly<{
  ok: boolean;
  classification: "Pass" | "Partial" | "Blocked";
  blockReason: "operator" | "network" | "olm_env" | null;
  olmCsToDeviceL2Pass: boolean;
  /** True only when live Pass + OBSCUR_MATRIX_OLM_LIVE_NAMED_ASK=1. */
  olmClaimable: boolean;
  matrixCleartextPassRetained: true;
  olmProductPathTipRetained: true;
  vodozemacTipRetained: true;
  dualLoginInvent: false;
  mxcInvent: false;
  gaClaimable: false;
  csSessionMode: Mp3fOlmCsSoakResult["csSessionMode"];
  matrix: Ga4MatrixOlmL3Matrix;
  detail: string;
  homeserverHost: string | null;
  roomId: string | null;
  eventId: string | null;
  mp3fDetail: string | null;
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

const baseMatrix = (params: Readonly<{
  envFlagPresent: boolean;
  namedAskPresent: boolean;
  mp3f?: Mp3fOlmCsMatrix | null;
}>): Ga4MatrixOlmL3Matrix => ({
  harnessReady: true,
  envFlagPresent: params.envFlagPresent,
  namedAskPresent: params.namedAskPresent,
  mp3fLinked: Boolean(params.mp3f),
  productPathParentsRetained: true,
  envPresent: params.mp3f?.envPresent ?? false,
  sessionReady: params.mp3f?.sessionReady ?? false,
  dualLoginOk: params.mp3f?.dualLoginOk ?? false,
  csSessionModeDualLogin: params.mp3f?.csSessionModeDualLogin ?? false,
  roomsListed: params.mp3f?.roomsListed ?? false,
  olmShareOk: params.mp3f?.olmShareOk ?? false,
  sendToDeviceOk: params.mp3f?.sendToDeviceOk ?? false,
  bobSyncSeesOlm: params.mp3f?.bobSyncSeesOlm ?? false,
  bobAcceptOk: params.mp3f?.bobAcceptOk ?? false,
  roomEncryptedSendOk: params.mp3f?.roomEncryptedSendOk ?? false,
  bobDecryptOk: params.mp3f?.bobDecryptOk ?? false,
  otkSourceHarnessExport: true,
  honestyNotOlmPass: true,
});

/**
 * GA4b soak. Default (no OBSCUR_MATRIX_OLM_LIVE) → Blocked harness Ready.
 * Live attempt reuses MP3f · olmClaimable only under LIVE_NAMED_ASK + green.
 */
export const runGa4MatrixOlmL3Soak = async (
  fetchImpl?: typeof fetch,
): Promise<Ga4MatrixOlmL3SoakResult> => {
  const envFlagPresent = readEnv("OBSCUR_MATRIX_OLM_LIVE") === "1";
  const namedAskPresent = readEnv("OBSCUR_MATRIX_OLM_LIVE_NAMED_ASK") === "1";

  if (!envFlagPresent) {
    return {
      ok: false,
      classification: "Blocked",
      blockReason: "operator",
      olmCsToDeviceL2Pass: false,
      olmClaimable: false,
      matrixCleartextPassRetained: true,
      olmProductPathTipRetained: true,
      vodozemacTipRetained: true,
      dualLoginInvent: false,
      mxcInvent: false,
      gaClaimable: false,
      csSessionMode: null,
      matrix: baseMatrix({ envFlagPresent: false, namedAskPresent }),
      detail:
        "OBSCUR_MATRIX_OLM_LIVE unset — harness READY; GA4b needs live HS Olm CS (MP3f) · invent false",
      homeserverHost: null,
      roomId: null,
      eventId: null,
      mp3fDetail: null,
    };
  }

  const mp3f = await runMp3fOlmCsToDeviceSoak(
    readMp3fOlmCsEnv(),
    fetchImpl,
  );

  const matrix = baseMatrix({
    envFlagPresent: true,
    namedAskPresent,
    mp3f: mp3f.matrix,
  });

  if (!mp3f.ok || !mp3f.olmCsToDeviceL2Pass) {
    return {
      ok: false,
      classification: "Blocked",
      blockReason: mp3f.blockReason === "network" ? "network" : "operator",
      olmCsToDeviceL2Pass: false,
      olmClaimable: false,
      matrixCleartextPassRetained: true,
      olmProductPathTipRetained: true,
      vodozemacTipRetained: true,
      dualLoginInvent: false,
      mxcInvent: false,
      gaClaimable: false,
      csSessionMode: mp3f.csSessionMode,
      matrix,
      detail: `GA4b Blocked — MP3f incomplete: ${mp3f.detail}`,
      homeserverHost: mp3f.homeserverHost,
      roomId: mp3f.roomId,
      eventId: mp3f.eventId,
      mp3fDetail: mp3f.detail,
    };
  }

  const olmClaimable = namedAskPresent === true;
  if (!namedAskPresent) {
    return {
      ok: true,
      classification: "Partial",
      blockReason: "olm_env",
      olmCsToDeviceL2Pass: true,
      olmClaimable: false,
      matrixCleartextPassRetained: true,
      olmProductPathTipRetained: true,
      vodozemacTipRetained: true,
      dualLoginInvent: false,
      mxcInvent: false,
      gaClaimable: false,
      csSessionMode: mp3f.csSessionMode,
      matrix,
      detail:
        "GA4b live Olm CS green · marketing needs OBSCUR_MATRIX_OLM_LIVE_NAMED_ASK=1 · olmClaimable false",
      homeserverHost: mp3f.homeserverHost,
      roomId: mp3f.roomId,
      eventId: mp3f.eventId,
      mp3fDetail: mp3f.detail,
    };
  }

  return {
    ok: true,
    classification: "Pass",
    blockReason: null,
    olmCsToDeviceL2Pass: true,
    olmClaimable,
    matrixCleartextPassRetained: true,
    olmProductPathTipRetained: true,
    vodozemacTipRetained: true,
    dualLoginInvent: false,
    mxcInvent: false,
    gaClaimable: false,
    csSessionMode: mp3f.csSessionMode,
    matrix,
    detail:
      "GA4b Pass — live Olm CS to-device under LIVE_NAMED_ASK · Continuity/Soft L3/Tor invent false · GA4c stamp owed",
    homeserverHost: mp3f.homeserverHost,
    roomId: mp3f.roomId,
    eventId: mp3f.eventId,
    mp3fDetail: mp3f.detail,
  };
};
