/**
 * Tor Verified Pass claim — packaged T5 A+B+C onion stamp.
 * Named ask `Tor Verified` · tip retained · ≠ Moat · ≠ TB parity.
 */

export const TOR_VERIFIED_PASS_CLAIM_TIP = true as const;

/** Marketing Pass from packaged T5 A+B+C onion evidence (2026-11-30). */
export const TOR_VERIFIED_PASS_CLAIMABLE_STAMP = true as const;

/** Never invent from this stamp. */
export const TOR_VERIFIED_PASS_CLAIM_MOAT = false as const;
export const TOR_VERIFIED_PASS_CLAIM_TB_PARITY = false as const;
export const TOR_VERIFIED_PASS_CLAIM_DESKTOP_ABC_INVENT = false as const;
export const TOR_VERIFIED_PASS_CLAIM_SFU = false as const;
export const TOR_VERIFIED_PASS_CLAIM_OLM = false as const;
export const TOR_VERIFIED_PASS_CLAIM_GA = false as const;

export const TOR_VERIFIED_PASS_CLAIM_NAMED_ASK = "Tor Verified" as const;
export const TOR_VERIFIED_PASS_CLAIM_PROOF_GATE = "verify:tor-verified-pass-claim" as const;
export const TOR_VERIFIED_PASS_CLAIM_NEXT_CUT_ID = "NAMED-ASK" as const;
export const TOR_VERIFIED_PASS_CLAIM_EVIDENCE =
  "CURRENT_T5_PACKAGED_ABC_EVIDENCE" as const;
