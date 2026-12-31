/**
 * Olm product path tip — remaster Matrix ports wire vodozemac.
 * Named ask `Olm product path tip` · olmClaimable stays false · ≠ Olm Pass.
 */

export const OLM_PRODUCT_PATH_TIP = true as const;

export const OLM_PRODUCT_PATH_WIRED = true as const;

/** Never invent from this tip. */
export const OLM_PRODUCT_PATH_OLM_CLAIMABLE = false as const;
export const OLM_PRODUCT_PATH_OLM_PASS_CLAIMABLE = false as const;
export const OLM_PRODUCT_PATH_DUAL_LOGIN_CLAIMABLE = false as const;
export const OLM_PRODUCT_PATH_MXC_PASS_CLAIMABLE = false as const;
export const OLM_PRODUCT_PATH_PROMOTE_PASS_CLAIMABLE = false as const;

export const OLM_PRODUCT_PATH_NAMED_ASK = "Olm product path tip" as const;
export const OLM_PRODUCT_PATH_PROOF_GATE = "verify:olm-product-path-tip" as const;
export const OLM_PRODUCT_PATH_NEXT_CUT_ID = "NAMED-ASK" as const;
export const OLM_PRODUCT_PATH_OWNER =
  "apps/desktop-ui/src/matrix/remaster-matrix-ports-olm-product-path.ts" as const;
