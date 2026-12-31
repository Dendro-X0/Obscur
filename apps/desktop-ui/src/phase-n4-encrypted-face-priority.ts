/**
 * Phase N4 — Plane B encrypted-face priority (truth + HOLD).
 * Cleartext ≠ north star · live Olm/SFU invent false · Soft L3 Fixed retained.
 */

export const PHASE_N4_ENCRYPTED_FACE_STAMP = "n4-e2ee" as const;
export const PHASE_N4_NAMED_ASK = "Phase N4 encrypted-face priority" as const;
export const PHASE_N4_PROOF_GATE = "verify:phase-n4-encrypted-face-priority" as const;

export const PHASE_N4_DONE_CRITERIA = [
  "hosts/relays carry ciphertext product copy",
  "cleartext Matrix = historical honesty only (≠ north star)",
  "Megolm / encrypted-room L1 retained",
  "live Olm / SFU HOLD · olmClaimable false · sfu invent false",
  "composer E2E cue · Soft L3 Fixed retained",
] as const;

export const PHASE_N4_CLEARTEXT_NORTH_STAR = false as const;
export const PHASE_N4_OLM_CLAIMABLE_INVENT = false as const;
export const PHASE_N4_OLM_PASS_INVENT = false as const;
export const PHASE_N4_SFU_PASS_INVENT = false as const;
export const PHASE_N4_SOFT_L3_INVENT = false as const;
export const PHASE_N4_GA_CLAIMABLE_INVENT = false as const;
export const PHASE_N4_PASS_INVENT = false as const;
