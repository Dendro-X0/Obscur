/**
 * TBP1 — TB parity named ask · invent refused.
 * Tor Browser parity complete invent false · CAPA/MPP1a invent refuse retained ·
 * Moat claimable retained · Moat Pass invent false · ≠ CAPTCHA/BridgeDB invent ·
 * ≠ Tor Verified invent/revoke · ≠ ask ENV · ≠ re-soak · gaClaimable false.
 */

export const TBP1 = true as const;
export const TB_PARITY_INVENT = false as const;
export const TB_PARITY_CLAIMABLE = false as const;
export const TB_PARITY_COMPLETE = false as const;
export const TBP1_MOAT_PASS_INVENT = false as const;
export const TBP1_CLAIMABLE_AS_PASS = false as const;
export const TBP1_CAPTCHA_INVENT = false as const;
export const TBP1_BRIDGEDB_INVENT = false as const;
export const TBP1_TOR_VERIFIED_INVENT = false as const;
export const TBP1_ASK_ENV = false as const;
export const TBP1_RESOAK = false as const;
export const TBP1_GA_CLAIMABLE = false as const;
export const TBP1_MAIN_SHELL_DUMP = false as const;

export const TBP1_NAMED_ASK = "TB parity" as const;
export const TBP1_PROOF_GATE = "verify:tbp1" as const;
export const TBP1_STAMP = "tbp1" as const;

/** Retained parents — invent fence does not revoke Moat claimable / Tor Verified Pass. */
export const TBP1_RETAINED_TIPS = [
  "docs/handoffs/session-checkpoint-2026-12-12-moat-claimable-as-pass-invent.md",
  "docs/handoffs/session-checkpoint-2026-12-12-moat-pass.md",
  "docs/handoffs/session-checkpoint-2026-12-12-tor-verified-retained-status.md",
  "docs/handoffs/session-checkpoint-2026-12-03-tor-verified-pass-claim.md",
] as const;

export const TBP1_SURFACES = [
  "moat-tb-parity-invent",
  "TB_PARITY_INVENT",
  "TB_PARITY_COMPLETE",
  "torVerifiedClaimable",
] as const;
