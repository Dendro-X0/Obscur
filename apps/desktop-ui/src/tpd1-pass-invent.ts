/**
 * TPD1PI — invent from TPD1 fence (named ask).
 * Invent refused · TPD1 densify ≠ Pass invent · TPS1a sync invent false retained ·
 * Soft L3 invent false · ≠ ask ENV · gaClaimable false.
 */

export const TPD1PI = true as const;
export const TPD1_PASS_INVENT = false as const;
export const TPD1PI_TYPING_SYNC_PASS = false as const;
export const TPD1PI_PRESENCE_SYNC_PASS = false as const;
export const TPD1PI_DELIVERY_SYNC_PASS = false as const;
export const TPD1PI_SOFT_L3_INVENT = false as const;
export const TPD1PI_ASK_ENV = false as const;
export const TPD1PI_RESOAK = false as const;
export const TPD1PI_GA_CLAIMABLE = false as const;
export const TPD1PI_MAIN_SHELL_DUMP = false as const;

export const TPD1PI_NAMED_ASK = "invent from TPD1" as const;
export const TPD1PI_PROOF_GATE = "verify:tpd1pi" as const;
export const TPD1PI_STAMP = "tpd1pi" as const;

/** Retained parents — invent fence does not revoke densify tip or TPS1a refuse. */
export const TPD1PI_RETAINED_TIPS = [
  "docs/handoffs/session-checkpoint-2026-12-12-typing-presence-delivery-polish-wave1.md",
  "docs/handoffs/session-checkpoint-2026-12-12-tpd-sync-pass.md",
  "docs/handoffs/session-checkpoint-2026-12-04-ga1d-e-daily-depth-close.md",
] as const;

export const TPD1PI_SURFACES = [
  "tpd1-pass-invent",
  "TPD1_PASS_INVENT",
  "tpd1",
  "TYPING_PRESENCE_DELIVERY_SYNC_CLAIMABLE",
] as const;
