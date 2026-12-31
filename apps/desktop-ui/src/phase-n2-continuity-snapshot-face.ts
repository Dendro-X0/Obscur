/**
 * Phase N2 — Continuity snapshot product face (user-held).
 * Live-delta / remote sync not offered · ≠ Continuity Pass invent · ≠ Soft L3 invent.
 */

export const PHASE_N2_CONTINUITY_SNAPSHOT_STAMP = "n2-snap" as const;
export const PHASE_N2_NAMED_ASK = "Phase N2 Continuity snapshot face" as const;
export const PHASE_N2_PROOF_GATE = "verify:phase-n2-continuity-snapshot-face" as const;

export const PHASE_N2_DONE_CRITERIA = [
  "sealed snapshot export/import sovereignty copy",
  "user moves the sealed state (not server restore)",
  "live delta sync not offered",
  "remote ambient account sync not offered on stranger face",
] as const;

export const PHASE_N2_PASS_INVENT = false as const;
export const PHASE_N2_CONTINUITY_PASS_INVENT = false as const;
export const PHASE_N2_LIVE_DELTA_SYNC_CLAIMABLE = false as const;
export const PHASE_N2_REMOTE_SYNC_PASS_INVENT = false as const;
export const PHASE_N2_SOFT_L3_INVENT = false as const;
export const PHASE_N2_GA_CLAIMABLE_INVENT = false as const;
