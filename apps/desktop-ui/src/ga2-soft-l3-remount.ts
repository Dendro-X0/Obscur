/**
 * GA2 — Soft L3 remount Pass (GA2c stamp).
 * Soak Pass under REMOUNT_NAMED_ASK · ≠ Soft L3 Fixed invent · Soft L3 Fixed Pass retained · gaClaimable false.
 */

export const GA2 = true as const;
export const GA2_PASS_INVENT = false as const;
/** Named-ask GA2c stamp · soak remountClaimable true retained. */
export const GA2_REMOUNT_CLAIMABLE = true as const;
export const GA2_REMOUNT_PASS = true as const;
export const GA2_SOFT_L3_FIXED_RETAINED = true as const;
export const GA2_MAIN_SHELL_DUMP = false as const;
export const GA2_GA_CLAIMABLE = false as const;

export const GA2_NAMED_ASK = "GA2 soft L3 remount" as const;
export const GA2_PROOF_GATE = "verify:ga2" as const;
export const GA2_OWNER = "scripts/r9c-soft-l3-dual-device-l2-soak.mjs" as const;
export const GA2_STAMP = "ga2" as const;
export const GA2_PASS_STAMP = "ga2c" as const;

export const GA2_SURFACES = [
  "ga2-soft-l3-remount",
  "OBSCUR_SOFT_L3_REMOUNT_NAMED_ASK",
  "dualDeviceSoftL3L2Pass",
] as const;

export const GA2_REMOUNT_NAMED_ASK_ENV = "OBSCUR_SOFT_L3_REMOUNT_NAMED_ASK" as const;

export type Ga2RemountReadiness = Readonly<{
  cdpAReachable: boolean;
  cdpBReachable: boolean;
  softL3RelayReachable: boolean;
  dualWindowReady: boolean;
  classification: "Ready" | "Blocked";
  blockReason: "operator" | "none";
  /** Preflight probe never invents Pass — stamp is GA2_REMOUNT_CLAIMABLE. */
  remountClaimable: false;
  detail: string;
}>;

/** Pure readiness classifier · CDP/relay probe only · never invents remount Pass. */
export const classifyGa2RemountReadiness = (params: Readonly<{
  cdpAReachable: boolean;
  cdpBReachable: boolean;
  softL3RelayReachable: boolean;
}>): Ga2RemountReadiness => {
  const dualWindowReady = params.cdpAReachable && params.cdpBReachable;
  const ready = dualWindowReady && params.softL3RelayReachable;
  if (ready) {
    return {
      cdpAReachable: true,
      cdpBReachable: true,
      softL3RelayReachable: true,
      dualWindowReady: true,
      classification: "Ready",
      blockReason: "none",
      remountClaimable: false,
      detail: "Preflight Ready · remount Pass stamp is GA2_REMOUNT_CLAIMABLE (soak + GA2c) · probe invent false",
    };
  }
  const missing: string[] = [];
  if (!params.cdpAReachable) {
    missing.push("CDP :9230");
  }
  if (!params.cdpBReachable) {
    missing.push("CDP :9231");
  }
  if (!params.softL3RelayReachable) {
    missing.push("Soft L3 relay :7000");
  }
  return {
    cdpAReachable: params.cdpAReachable,
    cdpBReachable: params.cdpBReachable,
    softL3RelayReachable: params.softL3RelayReachable,
    dualWindowReady,
    classification: "Blocked",
    blockReason: "operator",
    remountClaimable: false,
    detail: `Blocked (operator) · missing ${missing.join(" · ")} · remount invent false`,
  };
};
