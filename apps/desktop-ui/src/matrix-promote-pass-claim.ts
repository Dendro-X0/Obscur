/**
 * Matrix promote Pass claim — cleartext remaster Pass stamp.
 * Named ask `Pass claim` · L2 evidence · olmClaimable stays false.
 */

export const MATRIX_PROMOTE_PASS_CLAIM_TIP = true as const;

/** Marketing Pass for remaster Matrix promote cleartext (login · sync · send). */
export const MATRIX_PROMOTE_PASS_CLAIMABLE_STAMP = true as const;

/** Never invent from this tip. */
export const MATRIX_PROMOTE_PASS_CLAIM_OLM_CLAIMABLE = false as const;
export const MATRIX_PROMOTE_PASS_CLAIM_MXC_CLAIMABLE = false as const;
export const MATRIX_PROMOTE_PASS_CLAIM_DUAL_LOGIN_CLAIMABLE = false as const;
export const MATRIX_PROMOTE_PASS_CLAIM_TOR_CLAIMABLE = false as const;
export const MATRIX_PROMOTE_PASS_CLAIM_SFU_CLAIMABLE = false as const;
export const MATRIX_PROMOTE_PASS_CLAIM_GA = false as const;

export const MATRIX_PROMOTE_PASS_CLAIM_NAMED_ASK = "Pass claim" as const;
export const MATRIX_PROMOTE_PASS_CLAIM_PROOF_GATE = "verify:matrix-promote-pass-claim" as const;
export const MATRIX_PROMOTE_PASS_CLAIM_NEXT_CUT_ID = "NAMED-ASK" as const;
