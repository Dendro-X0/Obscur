/**
 * MPP1 — Moat Pass named ask band.
 * Pass stamp refused · MOAT_PASS_CLAIMABLE false · MRS1 claimable retained ·
 * CAP1/CAPUI/BDB1 invent refuse retained · ≠ Tor Verified invent · ≠ TB parity ·
 * ≠ CAPTCHA/BridgeDB invent · ≠ ask ENV · ≠ re-soak · gaClaimable false.
 */

export const MPP1 = true as const;
export const MOAT_PASS_INVENT = false as const;
export const MOAT_PASS_CLAIMABLE = false as const;
export const MPP1_CLAIMABLE_AS_PASS = false as const;
export const MPP1_CAPTCHA_INVENT = false as const;
export const MPP1_BRIDGEDB_INVENT = false as const;
export const MPP1_TB_PARITY = false as const;
export const MPP1_TOR_VERIFIED_INVENT = false as const;
export const MPP1_ASK_ENV = false as const;
export const MPP1_RESOAK = false as const;
export const MPP1_GA_CLAIMABLE = false as const;
export const MPP1_MAIN_SHELL_DUMP = false as const;

export const MPP1_NAMED_ASK = "Moat Pass" as const;
export const MPP1_PROOF_GATE = "verify:mpp1" as const;
export const MPP1_STAMP = "mpp1a" as const;

/** Retained parents — Pass invent fence does not revoke Moat claimable / Rdsys. */
export const MPP1_RETAINED_TIPS = [
  "docs/handoffs/session-checkpoint-2026-12-12-moat-retained-status.md",
  "docs/handoffs/session-checkpoint-2026-12-12-moat-bridgedb-invent.md",
  "docs/handoffs/session-checkpoint-2026-11-29-hub-pt-moat-l3.md",
  "docs/handoffs/session-checkpoint-2026-12-12-tor-verified-retained-status.md",
] as const;

export const MPP1_SURFACES = [
  "moat-pass",
  "MOAT_PASS_CLAIMABLE",
  "MOAT_CLAIMABLE",
  "TorPreferencePanel",
] as const;

export type Mpp1BlockReason =
  | "parked_full_product"
  | "captcha_bridgedb"
  | "tb_parity"
  | "none";

export type Mpp1Readiness = Readonly<{
  moatClaimableRetained: boolean;
  rdsysMeekLanded: boolean;
  captchaInvent: boolean;
  bridgedbInvent: boolean;
  tbParityComplete: boolean;
  classification: "Ready" | "Blocked";
  blockReason: Mpp1BlockReason;
  /** Full Moat Pass — never invents true from claimable / densify / L3 alone. */
  moatPassClaimable: false;
  detail: string;
}>;

/**
 * Pure readiness classifier · never invents moatPassClaimable true.
 * MOAT_CLAIMABLE + Rdsys alone stay Blocked (parked_full_product).
 */
export const classifyMpp1Readiness = (params: Readonly<{
  moatClaimableRetained: boolean;
  rdsysMeekLanded: boolean;
  captchaInvent: boolean;
  bridgedbInvent: boolean;
  tbParityComplete: boolean;
}>): Mpp1Readiness => {
  if (params.captchaInvent || params.bridgedbInvent) {
    return {
      ...params,
      classification: "Blocked",
      blockReason: "captcha_bridgedb",
      moatPassClaimable: false,
      detail:
        "Blocked (captcha_bridgedb) · CAPTCHA/BridgeDB invent refused · moatPassClaimable false",
    };
  }

  if (params.tbParityComplete) {
    return {
      ...params,
      classification: "Blocked",
      blockReason: "tb_parity",
      moatPassClaimable: false,
      detail:
        "Blocked (tb_parity) · TB parity invent refused · moatPassClaimable false",
    };
  }

  if (params.moatClaimableRetained && params.rdsysMeekLanded) {
    return {
      ...params,
      classification: "Blocked",
      blockReason: "parked_full_product",
      moatPassClaimable: false,
      detail:
        "Blocked (parked_full_product) · MOAT_CLAIMABLE + Rdsys retained · full Moat Pass PARKED · invent false",
    };
  }

  return {
    ...params,
    classification: "Blocked",
    blockReason: "parked_full_product",
    moatPassClaimable: false,
    detail:
      "Blocked (parked_full_product) · Moat Pass invent refused · moatPassClaimable false",
  };
};

/** Observed truth at MPP1a tip time — claimable/Rdsys yes · Pass PARKED. */
export const MPP1A_OBSERVED = {
  moatClaimableRetained: true,
  rdsysMeekLanded: true,
  captchaInvent: false,
  bridgedbInvent: false,
  tbParityComplete: false,
} as const;
