/**
 * DCS — Default Completion Sequence binding stamps.
 * Parent: docs/program/default-completion-sequence-2026-12.md
 * ≠ invent gaClaimable · ≠ invent live Pass · ≠ ask ENV.
 */

export const DEFAULT_COMPLETION_SEQUENCE = true as const;
export const DEFAULT_COMPLETION_SEQUENCE_STAMP = "dcs0" as const;
export const DEFAULT_COMPLETION_SEQUENCE_LAW =
  "docs/program/default-completion-sequence-2026-12.md" as const;
export const DEFAULT_COMPLETION_SEQUENCE_NAMED_ASK =
  "establish default sequence and move forward" as const;
export const DEFAULT_COMPLETION_SEQUENCE_PROOF_GATE =
  "verify:default-completion-sequence" as const;

export const DEFAULT_COMPLETION_SEQUENCE_GA_CLAIMABLE_INVENT = false as const;
export const DEFAULT_COMPLETION_SEQUENCE_ASK_ENV = false as const;
export const DEFAULT_COMPLETION_SEQUENCE_LIVE_BLOCKS_QUEUE = false as const;

/** Ordered unpaid client rows after DCS0. Live sidecar never blocks. */
export const DEFAULT_COMPLETION_SEQUENCE_ROWS = [
  "DCS1",
  "DCS2",
  "DCS3",
  "DCS4",
  "DCS5",
  "DCS6",
] as const;

export const DEFAULT_COMPLETION_SEQUENCE_LIVE_ROWS = [
  "DCS-LIVE-GA4",
  "DCS-LIVE-GA5",
  "DCS-LIVE-GA6",
] as const;

/** After DCS6 honesty shelf — client DCS closed · live PARKED. */
export const DEFAULT_COMPLETION_SEQUENCE_NEXT = "HOLD" as const;
