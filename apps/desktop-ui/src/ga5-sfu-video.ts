/**
 * GA5 — SFU video (GA reopen).
 * ≠ invent sfuVideoClaimable · ≠ invent SFU video Pass · tip + Pass bar retained ·
 * camera/live tip retained · lab.local ≠ live · gaClaimable false.
 */

export const GA5 = true as const;
export const GA5_PASS_INVENT = false as const;
export const GA5_SFU_VIDEO_CLAIMABLE = false as const;
export const GA5_TIP_RETAINED = true as const;
export const GA5_PASS_BAR_RETAINED = true as const;
export const GA5_CAMERA_LIVE_TIP_RETAINED = true as const;
export const GA5_LAB_LOCAL_AS_LIVE = false as const;
export const GA5_E2EE_INVENT = false as const;
export const GA5_MAIN_SHELL_DUMP = false as const;
export const GA5_GA_CLAIMABLE = false as const;

export const GA5_NAMED_ASK = "GA5 SFU" as const;
export const GA5_PROOF_GATE = "verify:ga5" as const;
export const GA5_OWNER = "scripts/ga5-sfu-video-l3-soak.mjs" as const;
export const GA5_STAMP = "ga5" as const;

export const GA5_SURFACES = [
  "ga5-sfu-video",
  "OBSCUR_SFU_LIVE_NAMED_ASK",
  "sfuVideoClaimable",
] as const;

export const GA5_SFU_NAMED_ASK_ENV = "OBSCUR_SFU_LIVE_NAMED_ASK" as const;

export type Ga5SfuReadiness = Readonly<{
  tipWired: boolean;
  liveOperatorReady: boolean;
  cameraMultiPeerReady: boolean;
  classification: "Ready" | "Blocked";
  blockReason: "operator" | "sfu_env" | "none";
  /** Preflight probe never invents Pass — stamp is future GA5c. */
  sfuVideoClaimable: false;
  detail: string;
}>;

/**
 * Pure readiness classifier · never invents sfuVideoClaimable true.
 * Live operator SFU + camera multi-peer still owed for GA5 Pass.
 */
export const classifyGa5SfuReadiness = (params: Readonly<{
  tipWired: boolean;
  liveOperatorReady: boolean;
  cameraMultiPeerReady: boolean;
}>): Ga5SfuReadiness => {
  if (params.tipWired && params.liveOperatorReady && params.cameraMultiPeerReady) {
    return {
      tipWired: true,
      liveOperatorReady: true,
      cameraMultiPeerReady: true,
      classification: "Ready",
      blockReason: "none",
      sfuVideoClaimable: false,
      detail:
        "Preflight Ready · GA5b live operator SFU + camera soak still owed · sfuVideoClaimable false until named L3 Pass",
    };
  }
  if (params.tipWired && !params.liveOperatorReady) {
    return {
      tipWired: true,
      liveOperatorReady: false,
      cameraMultiPeerReady: params.cameraMultiPeerReady,
      classification: "Blocked",
      blockReason: "operator",
      sfuVideoClaimable: false,
      detail:
        "Blocked (operator) · live SFU operator URL owed (not sfu.lab.local) · SFU Pass invent false",
    };
  }
  if (params.tipWired && params.liveOperatorReady && !params.cameraMultiPeerReady) {
    return {
      tipWired: true,
      liveOperatorReady: true,
      cameraMultiPeerReady: false,
      classification: "Blocked",
      blockReason: "sfu_env",
      sfuVideoClaimable: false,
      detail:
        "Blocked (sfu_env) · camera usable / multi-peer surface owed · invent false",
    };
  }
  return {
    tipWired: params.tipWired,
    liveOperatorReady: params.liveOperatorReady,
    cameraMultiPeerReady: params.cameraMultiPeerReady,
    classification: "Blocked",
    blockReason: "operator",
    sfuVideoClaimable: false,
    detail:
      "Blocked (operator) · remaster SFU tip / live operator / camera multi-peer incomplete · invent false",
  };
};
