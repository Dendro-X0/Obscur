/**
 * CAPUI — CAPTCHA UI/solve invent fence (named ask).
 * Invent refused · no challenge UI · no solveChallenge · CAP1 invent refuse retained ·
 * BridgeDB CANCELLED retained · Moat claimable retained · Moat Pass invent false ·
 * ≠ Tor Verified invent · ≠ TB parity · ≠ ask ENV · ≠ re-soak.
 */

export const CAPUI = true as const;
export const CAPTCHA_UI_INVENT = false as const;
export const CAPTCHA_SOLVE_INVENT = false as const;
export const CAPUI_PASS_INVENT = false as const;
export const CAPUI_BRIDGEDB_INVENT = false as const;
export const CAPUI_MOAT_PASS_INVENT = false as const;
export const CAPUI_TB_PARITY = false as const;
export const CAPUI_TOR_VERIFIED_INVENT = false as const;
export const CAPUI_ASK_ENV = false as const;
export const CAPUI_RESOAK = false as const;
export const CAPUI_GA_CLAIMABLE = false as const;
export const CAPUI_MAIN_SHELL_DUMP = false as const;

export const CAPUI_NAMED_ASK = "CAPTCHA UI/solve" as const;
export const CAPUI_PROOF_GATE = "verify:capui" as const;
export const CAPUI_STAMP = "capui" as const;

/** Retained parents — invent fence does not revoke CAP1 / MRS1 / Rdsys. */
export const CAPUI_RETAINED_TIPS = [
  "docs/handoffs/session-checkpoint-2026-12-12-moat-captcha-invent.md",
  "docs/handoffs/session-checkpoint-2026-12-12-moat-retained-status.md",
  "specs/backend/r6l3-moat-b2-rdsys-meek-design-2026-11.md",
] as const;

export const CAPUI_SURFACES = [
  "moat-captcha-ui-solve-invent",
  "CAPTCHA_UI_INVENT",
  "CAPTCHA_SOLVE_INVENT",
  "CAPTCHA_INVENT",
] as const;
