/**
 * GA3 — Continuity GA restore (L4+) reopen.
 * ≠ Continuity Pass re-invent · ≠ M4b L3 invent from Partial tip · ≠ live delta ·
 * Continuity Pass tip retained · M4b L3 Pass retained (checkpoint) · gaClaimable false.
 */

export const GA3 = true as const;
export const GA3_PASS_INVENT = false as const;
export const GA3_CONTINUITY_GA_CLAIMABLE = false as const;
export const GA3_L4_CLAIMABLE = false as const;
export const GA3_CONTINUITY_PASS_TIP_RETAINED = true as const;
export const GA3_M4B_L3_PASS_RETAINED = true as const;
export const GA3_LIVE_DELTA_INVENT = false as const;
export const GA3_MAIN_SHELL_DUMP = false as const;
export const GA3_GA_CLAIMABLE = false as const;

export const GA3_NAMED_ASK = "GA3 Continuity" as const;
export const GA3_PROOF_GATE = "verify:ga3" as const;
export const GA3_OWNER = "scripts/m4b-continuity-live-restore-l3-soak.mjs" as const;
export const GA3_STAMP = "ga3" as const;

export const GA3_SURFACES = [
  "ga3-continuity",
  "OBSCUR_CONTINUITY_LIVE_L4_NAMED_ASK",
  "continuityGaClaimable",
] as const;

export const GA3_L4_NAMED_ASK_ENV = "OBSCUR_CONTINUITY_LIVE_L4_NAMED_ASK" as const;

export type Ga3ContinuityReadiness = Readonly<{
  cdpAReachable: boolean;
  cdpBReachable: boolean;
  dualWindowReady: boolean;
  classification: "Ready" | "Blocked";
  blockReason: "operator" | "none";
  continuityGaClaimable: false;
  l4Claimable: false;
  detail: string;
}>;

/** Pure readiness classifier · never invents Continuity GA / L4 Pass. */
export const classifyGa3ContinuityReadiness = (params: Readonly<{
  cdpAReachable: boolean;
  cdpBReachable: boolean;
}>): Ga3ContinuityReadiness => {
  const dualWindowReady = params.cdpAReachable && params.cdpBReachable;
  if (dualWindowReady) {
    return {
      cdpAReachable: true,
      cdpBReachable: true,
      dualWindowReady: true,
      classification: "Ready",
      blockReason: "none",
      continuityGaClaimable: false,
      l4Claimable: false,
      detail: "Preflight Ready · Continuity GA L4 soak still owed · continuityGaClaimable false until named L4 Pass",
    };
  }
  const missing: string[] = [];
  if (!params.cdpAReachable) {
    missing.push("CDP :9230");
  }
  if (!params.cdpBReachable) {
    missing.push("CDP :9231");
  }
  return {
    cdpAReachable: params.cdpAReachable,
    cdpBReachable: params.cdpBReachable,
    dualWindowReady: false,
    classification: "Blocked",
    blockReason: "operator",
    continuityGaClaimable: false,
    l4Claimable: false,
    detail: `Blocked (operator) · missing ${missing.join(" · ")} · Continuity GA invent false`,
  };
};
