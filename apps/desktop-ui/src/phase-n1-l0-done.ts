/**
 * Phase N1 — Remaster L0 Done criteria (peer-local dual-profile sync).
 * Achievable E2EE-preserving · ≠ Continuity / remote sync / gaClaimable invent.
 */

export const PHASE_N1_L0_DONE_STAMP = "n1-l0" as const;
export const PHASE_N1_NAMED_ASK = "Phase N1 L0 Done" as const;
export const PHASE_N1_PROOF_GATE = "verify:phase-n1-l0-done" as const;

/** Product Done = L1 proofs + status honesty; live CodaCtrl dual-profile is Soft L3 tip when tagged. */
export const PHASE_N1_L0_DONE_CRITERIA = [
  "dual-profile trusted peer: text DM",
  "attachment pointer + CAS fetch/push",
  "edit + delete peer markers",
  "reactions over DM carrier",
  "status honesty: peer sync when online",
] as const;

export const PHASE_N1_PASS_INVENT = false as const;
export const PHASE_N1_CONTINUITY_PASS_INVENT = false as const;
export const PHASE_N1_REMOTE_SYNC_PASS_INVENT = false as const;
export const PHASE_N1_SOFT_L3_INVENT = false as const;
export const PHASE_N1_GA_CLAIMABLE_INVENT = false as const;
export const PHASE_N1_OLM_PASS_INVENT = false as const;
