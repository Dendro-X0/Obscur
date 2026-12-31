/**
 * AVP1 — AV Pass named ask band.
 * Umbrella AV Pass stamped after AVP1c dual-profile ≥15s green + named stamp ask ·
 * AV_CLAIMABLE true · SFU / conference invent false · CG1 densify ≠ Pass ·
 * R5e/P2 retained · gaClaimable false · live-secret HOLD · ≠ ask ENV.
 */

export const AVP1 = true as const;
export const AV_PASS_INVENT = false as const;
/** Umbrella marketing AV Pass — stamped under named ask after AVP1c soak green. */
export const AV_CLAIMABLE = true as const;
export const AVP1_CG1_AS_PASS = false as const;
export const AVP1_SFU_VIDEO_PASS = false as const;
export const AVP1_CONFERENCE_PASS = false as const;
export const AVP1_ASK_ENV = false as const;
export const AVP1_RESOAK = false as const;
export const AVP1_GA_CLAIMABLE = false as const;
export const AVP1_MAIN_SHELL_DUMP = false as const;

export const AVP1_NAMED_ASK = "AV Pass" as const;
export const AVP1_PROOF_GATE = "verify:avp1" as const;
export const AVP1_STAMP = "avp1a" as const;
export const AVP1_OWNER = "apps/desktop-ui/src/voice/media-partial-readiness.ts" as const;

/** Narrow retained tips — invent fence does not revoke R5e / P2. */
export const AVP1_RETAINED_TIPS = [
  "docs/handoffs/session-checkpoint-2026-11-19-r5e-video-usable-pass.md",
  "docs/handoffs/session-checkpoint-2026-11-19-p2-camera-webview2-pass.md",
  "docs/handoffs/p2-camera-usable-soak-latest.md",
  "docs/handoffs/session-checkpoint-2026-12-12-avp1c-live-soak.md",
] as const;

export const AVP1_SURFACES = [
  "av-pass",
  "AV_CLAIMABLE",
  "videoUsableClaimable",
  "r5e-video-usable-pass",
] as const;

export type Avp1BlockReason =
  | "dual_profile_proof"
  | "sfu"
  | "conference"
  | "invent_fence"
  | "none";

export type Avp1Readiness = Readonly<{
  r5eVideoUsableRetained: boolean;
  dualProfileAvSoakReady: boolean;
  sfuVideoClaimable: boolean;
  conferenceClaimable: boolean;
  classification: "Ready" | "Blocked" | "Pass";
  blockReason: Avp1BlockReason;
  /** Umbrella marketing AV Pass — true only under named stamp after dual-profile green. */
  avClaimable: boolean;
  detail: string;
}>;

/**
 * Pure readiness classifier · avClaimable follows module AV_CLAIMABLE when Ready gates hold.
 * SFU / conference invent still refuse Pass.
 */
export const classifyAvp1Readiness = (params: Readonly<{
  r5eVideoUsableRetained: boolean;
  dualProfileAvSoakReady: boolean;
  sfuVideoClaimable: boolean;
  conferenceClaimable: boolean;
  /** Inject for tests · defaults to module AV_CLAIMABLE. */
  umbrellaClaimable?: boolean;
}>): Avp1Readiness => {
  const umbrellaClaimable = params.umbrellaClaimable ?? AV_CLAIMABLE;

  if (params.sfuVideoClaimable) {
    return {
      ...params,
      classification: "Blocked",
      blockReason: "sfu",
      avClaimable: false,
      detail:
        "Blocked (sfu) · SFU video Pass invent refused under GA-defer · avClaimable false",
    };
  }

  if (params.conferenceClaimable) {
    return {
      ...params,
      classification: "Blocked",
      blockReason: "conference",
      avClaimable: false,
      detail:
        "Blocked (conference) · multiparty conference Pass invent refused · avClaimable false",
    };
  }

  if (
    params.r5eVideoUsableRetained
    && params.dualProfileAvSoakReady
    && !params.sfuVideoClaimable
    && !params.conferenceClaimable
  ) {
    if (umbrellaClaimable) {
      return {
        ...params,
        classification: "Pass",
        blockReason: "none",
        avClaimable: true,
        detail:
          "Umbrella AV Pass · R5e/P2 retained · AVP1c dual-profile ≥15s green · named stamp · SFU/conference invent false",
      };
    }
    return {
      ...params,
      classification: "Ready",
      blockReason: "none",
      avClaimable: false,
      detail:
        "Preflight Ready · umbrella AV Pass stamp still owed under future named ask · avClaimable false · R5e retained",
    };
  }

  if (params.r5eVideoUsableRetained && !params.dualProfileAvSoakReady) {
    return {
      ...params,
      classification: "Blocked",
      blockReason: "dual_profile_proof",
      avClaimable: false,
      detail:
        "Blocked (dual_profile_proof) · R5e/P2 video usable retained · M1-L3 dual-profile AV ≥15s soak owed · umbrella invent false",
    };
  }

  return {
    ...params,
    classification: "Blocked",
    blockReason: "invent_fence",
    avClaimable: false,
    detail:
      "Blocked (invent_fence) · CG1 densify / lab canvas / voice L1 ≠ AV Pass · invent false",
  };
};

/** Observed truth — R5e retained · AVP1c dual-profile ≥15s green · umbrella stamped · SFU/conference false. */
export const AVP1A_OBSERVED = {
  r5eVideoUsableRetained: true,
  dualProfileAvSoakReady: true,
  sfuVideoClaimable: false,
  conferenceClaimable: false,
} as const;
