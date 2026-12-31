/**
 * vodozemac wasm tip — vite browser WASM URL ownership for remaster keys path.
 * Named ask `vodozemac wasm tip` · olmClaimable stays false · ≠ Olm Pass.
 */

export const VODOZEMAC_WASM_TIP = true as const;

/** Browser loader owns pkg-web .wasm URL (no .vite/deps HTML residual). */
export const VODOZEMAC_WASM_BROWSER_URL_OWNED = true as const;

/** Never invent from this tip. */
export const VODOZEMAC_WASM_OLM_CLAIMABLE = false as const;
export const VODOZEMAC_WASM_OLM_PASS_CLAIMABLE = false as const;
export const VODOZEMAC_WASM_MXC_PASS_CLAIMABLE = false as const;
export const VODOZEMAC_WASM_DUAL_LOGIN_CLAIMABLE = false as const;
export const VODOZEMAC_WASM_TOR_CLAIMABLE = false as const;
export const VODOZEMAC_WASM_SFU_CLAIMABLE = false as const;
export const VODOZEMAC_WASM_GA = false as const;

export const VODOZEMAC_WASM_TIP_NAMED_ASK = "vodozemac wasm tip" as const;
export const VODOZEMAC_WASM_TIP_PROOF_GATE = "verify:vodozemac-wasm-tip" as const;
export const VODOZEMAC_WASM_TIP_NEXT_CUT_ID = "NAMED-ASK" as const;
export const VODOZEMAC_WASM_TIP_OWNER =
  "apps/desktop-ui/src/matrix/crypto/vodozemac-engine.ts" as const;
