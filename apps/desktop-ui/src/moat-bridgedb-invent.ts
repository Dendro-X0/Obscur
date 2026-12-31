/**
 * BDB1 — BridgeDB named ask · invent refused · CANCELLED retained.
 * BridgeDB retired (Oct 2024) · Rdsys replaces it · CAP1/CAPUI invent refuse retained ·
 * Moat claimable retained · Moat Pass invent false · ≠ CAPTCHA UI/solve ·
 * ≠ Tor Verified invent · ≠ TB parity · ≠ ask ENV · ≠ re-soak.
 */

export const BDB1 = true as const;
export const BRIDGEDB_INVENT = false as const;
export const BRIDGEDB_CLAIMABLE = false as const;
export const BRIDGEDB_CANCELLED_RETAINED = true as const;
export const BDB1_CAPTCHA_UI_INVENT = false as const;
export const BDB1_CAPTCHA_SOLVE_INVENT = false as const;
export const BDB1_MOAT_PASS_INVENT = false as const;
export const BDB1_TB_PARITY = false as const;
export const BDB1_TOR_VERIFIED_INVENT = false as const;
export const BDB1_ASK_ENV = false as const;
export const BDB1_RESOAK = false as const;
export const BDB1_GA_CLAIMABLE = false as const;
export const BDB1_MAIN_SHELL_DUMP = false as const;

export const BDB1_NAMED_ASK = "BridgeDB" as const;
export const BDB1_PROOF_GATE = "verify:bdb1" as const;
export const BDB1_STAMP = "bdb1" as const;

/** Retained parents — invent fence does not revoke CAP1 / CAPUI / MRS1 / Rdsys. */
export const BDB1_RETAINED_TIPS = [
  "docs/handoffs/session-checkpoint-2026-12-12-moat-captcha-ui-solve-invent.md",
  "docs/handoffs/session-checkpoint-2026-12-12-moat-captcha-invent.md",
  "docs/handoffs/session-checkpoint-2026-12-12-moat-retained-status.md",
  "specs/backend/r6l3-moat-b2-rdsys-meek-design-2026-11.md",
] as const;

export const BDB1_SURFACES = [
  "moat-bridgedb-invent",
  "BRIDGEDB_INVENT",
  "BRIDGEDB_CANCELLED_RETAINED",
  "MOAT_CLAIMABLE",
] as const;
