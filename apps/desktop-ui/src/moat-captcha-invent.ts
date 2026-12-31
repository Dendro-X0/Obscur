/**
 * CAP1 — CAPTCHA named ask · invent refused.
 * BridgeDB retired · legacy Moat CAPTCHA CANCELLED · Rdsys settings/defaults only ·
 * MRS1 Moat claimable retained · Moat Pass invent false · ≠ Tor Verified invent ·
 * ≠ TB parity · ≠ ask ENV · ≠ re-soak.
 */

export const CAP1 = true as const;
export const CAPTCHA_INVENT = false as const;
export const CAPTCHA_CLAIMABLE = false as const;
export const BRIDGEDB_CLIENT_INVENT = false as const;
export const CAP1_MOAT_PASS_INVENT = false as const;
export const CAP1_TB_PARITY = false as const;
export const CAP1_TOR_VERIFIED_INVENT = false as const;
export const CAP1_ASK_ENV = false as const;
export const CAP1_RESOAK = false as const;
export const CAP1_GA_CLAIMABLE = false as const;
export const CAP1_MAIN_SHELL_DUMP = false as const;

export const CAP1_NAMED_ASK = "CAPTCHA" as const;
export const CAP1_PROOF_GATE = "verify:cap1" as const;
export const CAP1_STAMP = "cap1" as const;

/** Retained honesty tips — invent fence does not revoke Moat claimable / Rdsys path. */
export const CAP1_RETAINED_TIPS = [
  "docs/handoffs/session-checkpoint-2026-12-12-moat-retained-status.md",
  "specs/backend/r6l3-moat-b2-rdsys-meek-design-2026-11.md",
  "docs/handoffs/session-checkpoint-2026-11-29-hub-pt-moat-l3.md",
] as const;

export const CAP1_SURFACES = [
  "moat-captcha-invent",
  "CAPTCHA_INVENT",
  "BRIDGEDB_CLIENT_INVENT",
  "MOAT_CLAIMABLE",
] as const;
