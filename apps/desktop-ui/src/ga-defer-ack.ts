/**
 * GA-defer ACK — maintainer signed package for PARKED/Blocked GA-in rows.
 * Named ask: maintainer 签 GA-defer · 2026-12-12.
 * ≠ invent olmClaimable · sfuVideoClaimable · Company-DC Verified ·
 * GA10_COLD_RUN_CLAIMABLE · gaClaimable · ENV nag · re-soak.
 */

export const GA_DEFER_ACK = true as const;
export const GA_DEFER_ACK_STAMP = "ga-defer-ack" as const;
export const GA_DEFER_ACK_SIGNED = true as const;
export const GA_DEFER_ACK_DATE = "2026-12-12" as const;
export const GA_DEFER_ACK_NAMED_ASK = "maintainer 签 GA-defer" as const;
export const GA_DEFER_ACK_PROOF_GATE = "verify:ga-defer-ack" as const;

export const GA_DEFER_ACK_OLM_CLAIMABLE = false as const;
export const GA_DEFER_ACK_SFU_VIDEO_CLAIMABLE = false as const;
export const GA_DEFER_ACK_COMPANY_DC_VERIFIED = false as const;
export const GA_DEFER_ACK_COLD_RUN_CLAIMABLE = false as const;
export const GA_DEFER_ACK_GA_CLAIMABLE = false as const;
export const GA_DEFER_ACK_ASK_ENV = false as const;
export const GA_DEFER_ACK_RESOAK = false as const;

export const GA_DEFER_ACK_BANDS = [
  "GA4",
  "GA5",
  "GA6",
  "GA10",
] as const;

export const GA_DEFER_ACK_PACKAGE =
  "docs/handoffs/ga-defer-ack-package-2026-12.md" as const;
