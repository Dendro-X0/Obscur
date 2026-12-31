/**
 * dual_login tip — remaster Matrix password vs token honesty.
 * Named ask `dual_login tip` · dualLoginClaimable stays false · ≠ dual_login Pass.
 * OAuth park retained · do not ask PASSWORD.
 */

export const DUAL_LOGIN_PRODUCT_PATH_TIP = true as const;

export const DUAL_LOGIN_PRODUCT_PATH_WIRED = true as const;

/** Never invent from this tip. */
export const DUAL_LOGIN_CLAIMABLE = false as const;
export const DUAL_LOGIN_PASS_CLAIMABLE = false as const;
export const DUAL_LOGIN_ASK_PASSWORD = false as const;
export const DUAL_LOGIN_OLM_CLAIMABLE = false as const;
export const DUAL_LOGIN_PROMOTE_PASS_CLAIMABLE = false as const;

export const DUAL_LOGIN_TIP_NAMED_ASK = "dual_login tip" as const;
export const DUAL_LOGIN_TIP_PROOF_GATE = "verify:dual-login-tip" as const;
export const DUAL_LOGIN_TIP_NEXT_CUT_ID = "NAMED-ASK" as const;
export const DUAL_LOGIN_TIP_OWNER =
  "apps/desktop-ui/src/matrix/MatrixSessionDoor.tsx" as const;

export type MatrixAuthPathKind = "password_dual_capable" | "token_single_session" | "none";

/** Classify remaster Matrix auth path · product honesty only · ≠ Pass. */
export const classifyMatrixAuthPath = (
  params: Readonly<{ password?: string | null; accessToken?: string | null }>,
): MatrixAuthPathKind => {
  if (params.password && params.password.trim().length > 0) {
    return "password_dual_capable";
  }
  if (params.accessToken && params.accessToken.trim().length > 0) {
    return "token_single_session";
  }
  return "none";
};
