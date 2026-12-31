/**
 * Product GA marketing stamp — posture A with GA-defer ACK retained.
 * Named ask: `flip gaClaimable` (2026-12-29) after P0 ReadyForMaintainerFlipAsk.
 * ≠ invent Soft L3 Fixed · Continuity live delta · Olm/SFU/Company-DC · ENV nag.
 */

export const GA_CLAIMABLE = true as const;
export const gaClaimable = GA_CLAIMABLE;

export const GA_CLAIMABLE_STAMP = "ga-claimable" as const;
export const GA_CLAIMABLE_NAMED_ASK = "flip gaClaimable" as const;
export const GA_CLAIMABLE_DATE = "2026-12-29" as const;
export const GA_CLAIMABLE_POSTURE = "A_ga_with_deferrals" as const;
export const GA_CLAIMABLE_PROOF_GATE = "verify:ga-claimable" as const;
export const GA_CLAIMABLE_OWNER = "apps/desktop-ui/src/ga-claimable.ts" as const;
export const GA_CLAIMABLE_TIP =
  "docs/handoffs/session-checkpoint-2026-12-29-ga-claimable-flip.md" as const;
export const GA_CLAIMABLE_PARENT_EXIT =
  "docs/handoffs/session-checkpoint-2026-12-29-p0-ga-exit-readiness.md" as const;
export const GA_CLAIMABLE_PLAN =
  "docs/program/production-public-release-plan-2026-12.md" as const;

/** Invent without named tip — always false. */
export const GA_CLAIMABLE_INVENT = false as const;
export const GA_CLAIMABLE_SOFT_L3_FIXED_INVENT = false as const;
export const GA_CLAIMABLE_CONTINUITY_LIVE_DELTA_INVENT = false as const;
export const GA_CLAIMABLE_OLM_CLAIMABLE = false as const;
export const GA_CLAIMABLE_SFU_VIDEO_CLAIMABLE = false as const;
export const GA_CLAIMABLE_COMPANY_DC_VERIFIED = false as const;
export const GA_CLAIMABLE_ASK_ENV = false as const;

export const GA_CLAIMABLE_PARENTS = [
  "p0-ga-exit-readiness",
  "ga-defer-ack",
  "ga10-packaged-stranger-cold-run",
  "ga2-soft-l3-remount",
  "ga3-continuity-ga",
] as const;
