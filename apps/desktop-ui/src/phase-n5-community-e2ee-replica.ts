/**
 * Phase N5 — Optional crowdfunded community E2EE replica (design + honesty).
 * Free public DC ≠ product core · ciphertext/opaque in · never plaintext inbox · ≠ remaster blocker.
 */

export const PHASE_N5_COMMUNITY_E2EE_STAMP = "n5-replica" as const;
export const PHASE_N5_NAMED_ASK = "Phase N5 community E2EE replica" as const;
export const PHASE_N5_PROOF_GATE = "verify:phase-n5-community-e2ee-replica" as const;

export const PHASE_N5_DONE_CRITERIA = [
  "opt-in crowdfunded E2EE relay/replica design stamped",
  "ciphertext in · opaque blobs out · never plaintext inbox",
  "free public DC not product core · not remaster blocker",
  "community replica Pass invent false · claimable false",
  "N1–N4 retained · HOLD Olm/SFU · ≠ ask ENV",
] as const;

/** Shape of a future opt-in host — design truth only · ≠ live Pass. */
export const PHASE_N5_REPLICA_DESIGN = {
  funding: "crowdfunded-opt-in",
  carrier: "e2ee-relay-or-replica",
  hostSees: "ciphertext-or-opaque-blobs",
  plaintextInbox: false,
  productCore: false,
  remasterBlocker: false,
} as const;

export const PHASE_N5_FREE_DC_AS_CORE = false as const;
export const PHASE_N5_PLAINTEXT_INBOX = false as const;
export const PHASE_N5_REPLICA_CLAIMABLE = false as const;
export const PHASE_N5_REPLICA_PASS_INVENT = false as const;
export const PHASE_N5_GA_CLAIMABLE_INVENT = false as const;
export const PHASE_N5_SOFT_L3_INVENT = false as const;
export const PHASE_N5_PASS_INVENT = false as const;
