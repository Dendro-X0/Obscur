/**
 * GA4 — Matrix Olm promote (GA reopen).
 * ≠ invent olmClaimable · ≠ invent Olm Pass · Matrix cleartext Pass retained ·
 * Olm product path tip retained · vodozemac tip retained · gaClaimable false.
 */

export const GA4 = true as const;
export const GA4_PASS_INVENT = false as const;
export const GA4_OLM_CLAIMABLE = false as const;
export const GA4_MATRIX_CLEARTEXT_PASS_RETAINED = true as const;
export const GA4_OLM_PRODUCT_PATH_TIP_RETAINED = true as const;
export const GA4_VODOZEMAC_TIP_RETAINED = true as const;
export const GA4_DUAL_LOGIN_INVENT = false as const;
export const GA4_MXC_INVENT = false as const;
export const GA4_MAIN_SHELL_DUMP = false as const;
export const GA4_GA_CLAIMABLE = false as const;

export const GA4_NAMED_ASK = "GA4 Matrix Olm" as const;
export const GA4_PROOF_GATE = "verify:ga4" as const;
export const GA4_OWNER = "scripts/ga4-matrix-olm-l3-soak.mjs" as const;
export const GA4_STAMP = "ga4" as const;

export const GA4_SURFACES = [
  "ga4-matrix-olm",
  "OBSCUR_MATRIX_OLM_LIVE_NAMED_ASK",
  "olmClaimable",
] as const;

export const GA4_OLM_NAMED_ASK_ENV = "OBSCUR_MATRIX_OLM_LIVE_NAMED_ASK" as const;

export type Ga4OlmReadiness = Readonly<{
  productPathWired: boolean;
  liveHsReady: boolean;
  dualDeviceReady: boolean;
  classification: "Ready" | "Blocked";
  blockReason: "operator" | "olm_env" | "none";
  /** Preflight probe never invents Pass — stamp is future GA4c. */
  olmClaimable: false;
  detail: string;
}>;

/**
 * Pure readiness classifier · never invents olmClaimable true.
 * Live encrypted + Olm share still owed for GA4 Pass.
 */
export const classifyGa4OlmReadiness = (params: Readonly<{
  productPathWired: boolean;
  liveHsReady: boolean;
  dualDeviceReady: boolean;
}>): Ga4OlmReadiness => {
  if (params.productPathWired && params.liveHsReady && params.dualDeviceReady) {
    return {
      productPathWired: true,
      liveHsReady: true,
      dualDeviceReady: true,
      classification: "Ready",
      blockReason: "none",
      olmClaimable: false,
      detail:
        "Preflight Ready · GA4b live encrypted + Olm share soak still owed · olmClaimable false until named L3 Pass",
    };
  }
  if (params.productPathWired && !params.liveHsReady) {
    return {
      productPathWired: true,
      liveHsReady: false,
      dualDeviceReady: params.dualDeviceReady,
      classification: "Blocked",
      blockReason: "operator",
      olmClaimable: false,
      detail: "Blocked (operator) · live Matrix HS / credentials owed · Olm Pass invent false",
    };
  }
  if (params.productPathWired && params.liveHsReady && !params.dualDeviceReady) {
    return {
      productPathWired: true,
      liveHsReady: true,
      dualDeviceReady: false,
      classification: "Blocked",
      blockReason: "olm_env",
      olmClaimable: false,
      detail:
        "Blocked (olm_env) · dual-device / Olm share surface owed · invent false",
    };
  }
  return {
    productPathWired: params.productPathWired,
    liveHsReady: params.liveHsReady,
    dualDeviceReady: params.dualDeviceReady,
    classification: "Blocked",
    blockReason: "operator",
    olmClaimable: false,
    detail:
      "Blocked (operator) · remaster Olm product path / live HS / dual-device incomplete · invent false",
  };
};
