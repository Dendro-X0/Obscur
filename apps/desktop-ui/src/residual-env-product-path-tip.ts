/**
 * residual env tip — presence-only residual catalog.
 * Named ask `residual env tip` · ≠ invent Pass · ≠ ask PASSWORD · ≠ print secrets.
 */

export const RESIDUAL_ENV_PRODUCT_PATH_TIP = true as const;
export const RESIDUAL_ENV_CATALOG_WIRED = true as const;

/** Never invent from this tip. */
export const RESIDUAL_ENV_ASK_PASSWORD = false as const;
export const RESIDUAL_ENV_P4I_PASS_CLAIMABLE = false as const;
export const RESIDUAL_ENV_DUAL_LOGIN_CLAIMABLE = false as const;
export const RESIDUAL_ENV_SECRETS_IN_PROOF = false as const;
export const RESIDUAL_ENV_TOR_VERIFIED_CLAIMABLE = false as const;
export const RESIDUAL_ENV_SDK_PASS_CLAIMABLE = false as const;

export const RESIDUAL_ENV_TIP_NAMED_ASK = "residual env tip" as const;
export const RESIDUAL_ENV_TIP_PROOF_GATE = "verify:residual-env-tip" as const;
export const RESIDUAL_ENV_TIP_NEXT_CUT_ID = "NAMED-ASK" as const;
export const RESIDUAL_ENV_TIP_OWNER =
  "apps/desktop-ui/src/settings/ResidualEnvHonestyPanel.tsx" as const;

export type ResidualEnvKeyId =
  | "OBSCUR_MATRIX_PASSWORD"
  | "OBSCUR_PRIVATE_DC_OPERATOR_BASE_URL";

export type ResidualEnvRow = Readonly<{
  id: ResidualEnvKeyId;
  present: boolean;
  status: "present" | "missing";
  unblocks: string;
  law: string;
  passClaimableFromPresence: false;
}>;

export type ResidualEnvPresenceInput = Readonly<{
  matrixPasswordPresent: boolean;
  privateDcOperatorUrlPresent: boolean;
  /** Optional context — token path may already green Atom A. */
  matrixTokenPresent?: boolean;
  matrixHsPresent?: boolean;
}>;

export type ResidualEnvCatalog = Readonly<{
  rows: ReadonlyArray<ResidualEnvRow>;
  missingCount: number;
  askPassword: false;
  p4iPassClaimable: false;
  dualLoginClaimable: false;
  honesty: string;
}>;

/** Presence-only classifier · never accepts secret values. */
export const evaluateResidualEnvPresence = (
  input: ResidualEnvPresenceInput,
): ResidualEnvCatalog => {
  const rows: ResidualEnvRow[] = [
    {
      id: "OBSCUR_MATRIX_PASSWORD",
      present: input.matrixPasswordPresent,
      status: input.matrixPasswordPresent ? "present" : "missing",
      unblocks: "dual_login L2 (password-capable Matrix account)",
      law: input.matrixPasswordPresent
        ? "Password env present · dual_login L2 still needs named soak · dualLoginClaimable false · ≠ invent Pass"
        : "OAuth park · do not ask PASSWORD · dualLoginClaimable false · token path may still green Atom A",
      passClaimableFromPresence: false,
    },
    {
      id: "OBSCUR_PRIVATE_DC_OPERATOR_BASE_URL",
      present: input.privateDcOperatorUrlPresent,
      status: input.privateDcOperatorUrlPresent ? "present" : "missing",
      unblocks: "M2a / P4i company-DC live soak",
      law: input.privateDcOperatorUrlPresent
        ? "Operator URL present · P4i live still needs named soak · ≠ invent P4i Pass"
        : "Blocked without operator URL · ≠ invent P4i Pass from tip",
      passClaimableFromPresence: false,
    },
  ];

  const missingCount = rows.filter((row) => !row.present).length;
  const tokenCtx = input.matrixTokenPresent && input.matrixHsPresent
    ? " · Matrix token+HS may already green Atom A"
    : "";

  return {
    rows,
    missingCount,
    askPassword: false,
    p4iPassClaimable: false,
    dualLoginClaimable: false,
    honesty:
      `Residual env catalog · ${missingCount} missing · presence-only · ≠ ask PASSWORD · ≠ invent P4i / dual_login Pass${tokenCtx}`,
  };
};
