/**
 * Phase N3 — Local anti-abuse gates are the product bar.
 * Global bot / farm Pass not offered · Soft L3 invent false · Pass invent false.
 */

export const PHASE_N3_LOCAL_ANTI_ABUSE_STAMP = "n3-abuse" as const;
export const PHASE_N3_NAMED_ASK = "Phase N3 local anti-abuse bar" as const;
export const PHASE_N3_PROOF_GATE = "verify:phase-n3-local-anti-abuse-bar" as const;

/** Achievable local bar — not a Telegram-style global anti-spam farm. */
export const PHASE_N3_LOCAL_ANTI_ABUSE_BAR = [
  "invite / trust-before-dial (Trust CRM)",
  "device-local blocklist",
  "inbound media quarantine sandbox",
  "unlock attempt rate limit",
  "stranger-first Connection Profile (no invent contacts)",
] as const;

export const PHASE_N3_GLOBAL_BOT_PASS_OFFERED = false as const;
export const PHASE_N3_PASS_INVENT = false as const;
export const PHASE_N3_SOFT_L3_INVENT = false as const;
export const PHASE_N3_GA_CLAIMABLE_INVENT = false as const;
export const PHASE_N3_CONTINUITY_PASS_INVENT = false as const;
