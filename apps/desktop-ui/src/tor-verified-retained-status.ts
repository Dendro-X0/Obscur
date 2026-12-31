/**
 * TVRS — Tor Verified named ask · retained Pass status.
 * Packaged T5 A+B+C Pass retained · no re-soak · ≠ ask ENV ·
 * densify (RLY1/…) ≠ invent · ≠ revoke · Moat/TB parity invent false · gaClaimable false.
 */

export const TVRS = true as const;
export const TOR_VERIFIED_PASS_RETAINED = true as const;
export const TOR_VERIFIED_PASS_INVENT = false as const;
export const TVRS_RLY1_AS_PASS = false as const;
export const TVRS_ASK_ENV = false as const;
export const TVRS_RESOAK = false as const;
export const TVRS_MOAT = false as const;
export const TVRS_TB_PARITY = false as const;
export const TVRS_GA_CLAIMABLE = false as const;
export const TVRS_MAIN_SHELL_DUMP = false as const;

export const TVRS_NAMED_ASK = "Tor Verified pass" as const;
export const TVRS_PROOF_GATE = "verify:tvrs" as const;
export const TVRS_STAMP = "tvrs" as const;

/** Retained Tor Verified Pass tips — invent fence does not revoke. */
export const TVRS_RETAINED_TIPS = [
  "docs/handoffs/session-checkpoint-2026-12-03-tor-verified-pass-claim.md",
  "docs/handoffs/session-checkpoint-2026-11-30-t5-c-onion-sticky-pass.md",
  "docs/handoffs/session-checkpoint-2026-12-02-tor-verified-tip.md",
  "docs/handoffs/tor-verified-packaged-abc-attempt-latest.md",
] as const;

export const TVRS_SURFACES = [
  "tor-verified-retained-status",
  "TOR_VERIFIED_PASS_RETAINED",
  "torVerifiedClaimable",
  "TorPreferencePanel",
] as const;
