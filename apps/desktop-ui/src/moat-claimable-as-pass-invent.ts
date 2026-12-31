/**
 * CAPA — claimable-as-Pass invent fence (named ask).
 * Invent refused · MOAT_CLAIMABLE true ≠ Moat Pass · MPP1a Pass stamp refuse retained ·
 * CAP1/CAPUI/BDB1 invent refuse retained · ≠ Tor Verified invent · ≠ TB parity ·
 * ≠ ask ENV · ≠ re-soak · gaClaimable false.
 */

export const CAPA = true as const;
export const CLAIMABLE_AS_PASS_INVENT = false as const;
export const CAPA_MOAT_PASS_INVENT = false as const;
export const CAPA_MOAT_PASS_CLAIMABLE = false as const;
export const CAPA_CAPTCHA_INVENT = false as const;
export const CAPA_BRIDGEDB_INVENT = false as const;
export const CAPA_TB_PARITY = false as const;
export const CAPA_TOR_VERIFIED_INVENT = false as const;
export const CAPA_ASK_ENV = false as const;
export const CAPA_RESOAK = false as const;
export const CAPA_GA_CLAIMABLE = false as const;
export const CAPA_MAIN_SHELL_DUMP = false as const;

export const CAPA_NAMED_ASK = "claimable-as-Pass" as const;
export const CAPA_PROOF_GATE = "verify:capa" as const;
export const CAPA_STAMP = "capa" as const;

/** Retained parents — invent fence does not revoke claimable or MPP1a refuse. */
export const CAPA_RETAINED_TIPS = [
  "docs/handoffs/session-checkpoint-2026-12-12-moat-pass.md",
  "docs/handoffs/session-checkpoint-2026-12-12-moat-retained-status.md",
  "docs/handoffs/session-checkpoint-2026-11-29-hub-pt-moat-l3.md",
] as const;

export const CAPA_SURFACES = [
  "moat-claimable-as-pass-invent",
  "CLAIMABLE_AS_PASS_INVENT",
  "MPP1_CLAIMABLE_AS_PASS",
  "MOAT_CLAIMABLE",
] as const;
