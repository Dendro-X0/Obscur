/**
 * SL3PI — Soft L3 Pass invent fence (named ask).
 * Invent refused · Soft L3 Fixed/contact/remount Pass retained · DIS1 densify ≠ Pass invent ·
 * no re-soak · ≠ ask ENV · gaClaimable false · MainShell dump false.
 */

export const SL3PI = true as const;
export const SOFT_L3_PASS_INVENT = false as const;
export const SL3PI_DIS1_AS_PASS = false as const;
export const SL3PI_ASK_ENV = false as const;
export const SL3PI_RESOAK = false as const;
export const SL3PI_GA_CLAIMABLE = false as const;
export const SL3PI_MAIN_SHELL_DUMP = false as const;

export const SL3PI_NAMED_ASK = "Soft L3 Pass invent" as const;
export const SL3PI_PROOF_GATE = "verify:sl3pi" as const;
export const SL3PI_STAMP = "sl3pi" as const;

/** Retained Soft L3 Pass tips — invent fence does not revoke. */
export const SL3PI_RETAINED_TIPS = [
  "docs/handoffs/session-checkpoint-2026-11-30-soft-l3-fixed-pass.md",
  "docs/handoffs/session-checkpoint-2026-11-30-soft-l3-contact-pass.md",
  "docs/handoffs/session-checkpoint-2026-12-04-ga2c-soft-l3-remount-pass.md",
  "docs/handoffs/session-checkpoint-2026-12-11-soft-l3-retained-status.md",
] as const;

export const SL3PI_SURFACES = [
  "soft-l3-pass-invent",
  "SOFT_L3_PASS_INVENT",
  "dis1",
  "softL3FixedClaimable",
] as const;
