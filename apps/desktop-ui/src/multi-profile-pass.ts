/**
 * MPP1 — multi-profile Pass named ask band.
 * Hard-profile dual-window + isolation checklist · stamped under named ask ·
 * MULTI_PROFILE_PASS_CLAIMABLE true · PD1/S4 actions retained · Soft L3 invent false ·
 * gaClaimable false · ≠ ask ENV · umbrella AV Pass retained · ≠ invent SFU/conference.
 */

export const MPP1 = true as const;
export const MULTI_PROFILE_PASS_INVENT = false as const;
/** Multi-profile Pass — stamped under named ask after Ready isolation checklist. */
export const MULTI_PROFILE_PASS_CLAIMABLE = true as const;
export const MPP1_ASK_ENV = false as const;
export const MPP1_SOFT_L3_INVENT = false as const;
export const MPP1_GA_CLAIMABLE = false as const;
export const MPP1_MAIN_SHELL_DUMP = false as const;
export const MPP1_AV_PASS_REVOKE = false as const;

export const MPP1_NAMED_ASK = "multi-profile Pass" as const;
export const MPP1_PROOF_GATE = "verify:multi-profile-pass" as const;
export const MPP1_STAMP = "mpp1b" as const;
export const MPP1_OWNER = "apps/desktop-ui/src/multi-profile-pass.ts" as const;

/** Isolation checklist — harness / observed truth · claimable true after named stamp. */
export const MPP1_ISOLATION_CHECKLIST = [
  "dual_hard_profile_windows",
  "distinct_window_chrome_and_identity",
  "open_profile_window_from_titlebar",
  "webview_data_directory_partition",
  "manage_create_rename_remove_available",
  "cross_window_product_path_observed",
] as const;

export const MPP1_RETAINED_TIPS = [
  "docs/handoffs/session-checkpoint-2026-12-11-multi-profile-dual-window-eyes.md",
  "docs/handoffs/session-checkpoint-2026-12-12-avp1c-live-soak.md",
  "docs/handoffs/session-checkpoint-2026-12-12-av-pass.md",
] as const;

export type Mpp1BlockReason =
  | "isolation_checklist"
  | "invent_fence"
  | "none";

export type Mpp1Readiness = Readonly<{
  dualWindowEyesObserved: boolean;
  isolationChecklistReady: boolean;
  classification: "Ready" | "Blocked" | "Pass";
  blockReason: Mpp1BlockReason;
  multiProfilePassClaimable: boolean;
  detail: string;
}>;

/**
 * Pure readiness classifier · claimable follows module MULTI_PROFILE_PASS_CLAIMABLE when Ready.
 */
export const classifyMpp1Readiness = (params: Readonly<{
  dualWindowEyesObserved: boolean;
  isolationChecklistReady: boolean;
  /** Inject for tests · defaults to module MULTI_PROFILE_PASS_CLAIMABLE. */
  umbrellaClaimable?: boolean;
}>): Mpp1Readiness => {
  const claimable = params.umbrellaClaimable ?? MULTI_PROFILE_PASS_CLAIMABLE;

  if (!params.dualWindowEyesObserved || !params.isolationChecklistReady) {
    return {
      ...params,
      classification: "Blocked",
      blockReason: "isolation_checklist",
      multiProfilePassClaimable: false,
      detail:
        "Blocked (isolation_checklist) · dual hard-profile windows / isolation checklist unpaid · claimable false · ≠ ask ENV",
    };
  }

  if (claimable) {
    return {
      ...params,
      classification: "Pass",
      blockReason: "none",
      multiProfilePassClaimable: true,
      detail:
        "Multi-profile Pass · dual-window isolation green · named stamp · Soft L3 invent false · ≠ ask ENV",
    };
  }

  return {
    ...params,
    classification: "Ready",
    blockReason: "none",
    multiProfilePassClaimable: false,
    detail:
      "Preflight Ready · isolation checklist green · multi-profile Pass stamp still owed under named stamp ask · claimable false",
  };
};

/**
 * Observed at MPP1 tip — dual-window eyes + AVP1c A/B prove checklist · named stamp applied.
 */
export const MPP1A_OBSERVED = {
  dualWindowEyesObserved: true,
  isolationChecklistReady: true,
} as const;
