/**
 * GA3 — Continuity GA restore (GA3c stamp).
 * Packaged L4 soak Pass under L4_NAMED_ASK · Continuity Pass tip retained · M4b L3 Pass retained ·
 * ≠ invent live delta · gaClaimable false.
 */

export const GA3 = true as const;
export const GA3_PASS_INVENT = false as const;
/** Named-ask GA3c stamp · soak continuityGaClaimable true retained. */
export const GA3_CONTINUITY_GA_CLAIMABLE = true as const;
export const GA3_CONTINUITY_GA_PASS = true as const;
export const GA3_LIVE_DELTA_INVENT = false as const;
export const GA3_CONTINUITY_PASS_TIP_RETAINED = true as const;
export const GA3_M4B_L3_PASS_RETAINED = true as const;
export const GA3_MAIN_SHELL_DUMP = false as const;
export const GA3_GA_CLAIMABLE = false as const;

export const GA3_NAMED_ASK = "GA3 Continuity" as const;
export const GA3_PROOF_GATE = "verify:ga3" as const;
export const GA3_OWNER = "scripts/ga3-continuity-ga-l4-soak.mjs" as const;
export const GA3_STAMP = "ga3" as const;
export const GA3_PASS_STAMP = "ga3c" as const;

export const GA3_SURFACES = [
  "ga3-continuity-ga",
  "OBSCUR_CONTINUITY_LIVE_L4_NAMED_ASK",
  "continuityGaClaimable",
] as const;

export const GA3_L4_NAMED_ASK_ENV = "OBSCUR_CONTINUITY_LIVE_L4_NAMED_ASK" as const;

export type Ga3ContinuityReadiness = Readonly<{
  cdpAReachable: boolean;
  cdpBReachable: boolean;
  dualWindowReady: boolean;
  packagedOrTwoHostReady: boolean;
  classification: "Ready" | "Blocked";
  blockReason: "operator" | "l4_env" | "none";
  /** Preflight probe never invents Pass — stamp is GA3_CONTINUITY_GA_CLAIMABLE. */
  continuityGaClaimable: false;
  detail: string;
}>;

/**
 * Pure readiness classifier · never invents continuityGaClaimable true.
 * L4 Pass needs packaged / stranger / two-host — dual CDP alone is not L4.
 */
export const classifyGa3ContinuityReadiness = (params: Readonly<{
  cdpAReachable: boolean;
  cdpBReachable: boolean;
  packagedOrTwoHostReady: boolean;
}>): Ga3ContinuityReadiness => {
  const dualWindowReady = params.cdpAReachable && params.cdpBReachable;
  if (params.packagedOrTwoHostReady && dualWindowReady) {
    return {
      cdpAReachable: true,
      cdpBReachable: true,
      dualWindowReady: true,
      packagedOrTwoHostReady: true,
      classification: "Ready",
      blockReason: "none",
      continuityGaClaimable: false,
      detail:
        "Preflight Ready · Continuity GA Pass stamp is GA3_CONTINUITY_GA_CLAIMABLE (soak + GA3c) · probe invent false",
    };
  }
  if (dualWindowReady && !params.packagedOrTwoHostReady) {
    return {
      cdpAReachable: true,
      cdpBReachable: true,
      dualWindowReady: true,
      packagedOrTwoHostReady: false,
      classification: "Blocked",
      blockReason: "l4_env",
      continuityGaClaimable: false,
      detail: "Blocked (l4_env) · dual CDP up · packaged/stranger/two-host L4 surface owed · invent false",
    };
  }
  const missing: string[] = [];
  if (!params.cdpAReachable) {
    missing.push("CDP :9230");
  }
  if (!params.cdpBReachable) {
    missing.push("CDP :9231");
  }
  if (!params.packagedOrTwoHostReady) {
    missing.push("packaged/two-host L4");
  }
  return {
    cdpAReachable: params.cdpAReachable,
    cdpBReachable: params.cdpBReachable,
    dualWindowReady,
    packagedOrTwoHostReady: params.packagedOrTwoHostReady,
    classification: "Blocked",
    blockReason: "operator",
    continuityGaClaimable: false,
    detail: `Blocked (operator) · missing ${missing.join(" · ")} · Continuity GA invent false`,
  };
};
